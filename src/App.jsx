import './App.css';
import Pokemon from './data/pokemon.json';
import Arrow from './Arrow';
import QuizImage from './QuizImage.jsx';
import React from 'react';
import Autocomplete from "./Autocomplete";
import GameProgress from "./GameProgress";
import {encryptStorage} from "./utils/storage";
import {getLocalizedString} from "./utils/TranslationData"
import ShareSocialMedia from "./ShareSocialMedia";
import {Navigate, useParams} from "react-router-dom";
import { generations } from "./utils/generations";

function withParams(Component) {
    return props => <Component {...props} stats={useParams().stats} />;
}

function pokemonPool(mode, generation) {
    return mode === 2 ? Pokemon.filter(pokemon => pokemon.gen === generation) : Pokemon;
}

function choosePokemonId(available, mode, currentId) {
    if (!available.length) return -1;

    if (mode === 0) {
        const choices = available.length > 1
            ? available.filter(pokemon => pokemon.id !== currentId)
            : available;
        return choices[Math.floor(Math.random() * choices.length)].id;
    }

    return (available.find(pokemon => pokemon.id > currentId) ?? available[0]).id;
}

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: null,
            nextId: null,
            imageReady: false,
            textPokemon : "",
            evaluateAnswer : "",
            listPokemon: {},
            disableInput : false,
            sortedIdPokemon:0,
            answer: null,
            last10Pokemon: [],
            chosenGen: 1,
            autocompleteOpt : true
        };
    }

    resetProgression = () => {
        const listPokemon = encryptStorage.getItem('pokemonNorm', false) || {};
        delete listPokemon[this.props.lang];
        if (Object.keys(listPokemon).length) {
            encryptStorage.setItem('pokemonNorm', JSON.stringify(listPokemon));
        } else {
            encryptStorage.removeItem('pokemonNorm');
        }

        this.setState({
            listPokemon,
            evaluateAnswer: ""
        }, () => this.handlePokemonChoice(this.state.sortedIdPokemon, true));
    }

    handlePokemonChoice(sortedIdPokemon, restart = false) {
        const { count, nextId, listPokemon, chosenGen } = this.state;
        const known = new Set(listPokemon[this.props.lang] ?? []);
        const available = pokemonPool(sortedIdPokemon, chosenGen).filter(pokemon => !known.has(pokemon.id));

        // Recheck the queued choice against the latest progress before displaying it.
        const useQueued = !restart && available.some(pokemon => pokemon.id === nextId);
        const id = useQueued ? nextId : choosePokemonId(available, sortedIdPokemon, restart ? 0 : count);
        const following = available.length > 1 ? choosePokemonId(available, sortedIdPokemon, id) : null;

        this.setState({
            count: id,
            nextId: following,
            imageReady: id === count && this.state.imageReady,
            textPokemon: "",
            sortedIdPokemon,
            ...(restart && { answer: null, last10Pokemon: [] }),
            disableInput: false
        });
    }

    componentDidMount() {
        const listPokemon = encryptStorage.getItem('pokemonNorm', false) || {};
        this.setState({ listPokemon }, () => this.handlePokemonChoice(0, true));
    }

    submitAnswer = (event) => {
        event.preventDefault();
        const { imageReady, disableInput, count, textPokemon } = this.state;
        if (!imageReady || disableInput) return;

        const pokemon = Pokemon.find(item => item.id === count);
        if (pokemon) this.validatePokemon(pokemon.names[this.props.lang], textPokemon);
    }

    validatePokemon(real_pokemon, input_pokemon) {
        const pokemonId = this.state.count;
        const langKey = this.props.lang;
        const isCorrect = real_pokemon.toLowerCase() === input_pokemon.trim().toLowerCase();

        if (isCorrect) {
            this.setState(prevState => {
                const updatedList = {
                    ...prevState.listPokemon,
                    [langKey]: [
                        ...(prevState.listPokemon[langKey] || []),
                        pokemonId
                    ]
                };

                encryptStorage.setItem('pokemonNorm', JSON.stringify(updatedList));

                return {
                    listPokemon: updatedList,
                    evaluateAnswer: 'correct',
                    answer: null
                };
            }, () => {
                this.handlePokemonChoice(this.state.sortedIdPokemon);
            });
        } else {
            this.setState(prevState => ({
                last10Pokemon: [...prevState.last10Pokemon, pokemonId].slice(-10),
                evaluateAnswer: "incorrect",
                answer: real_pokemon.toUpperCase()
            }), () => {
                this.handlePokemonChoice(this.state.sortedIdPokemon);
            });
        }

        setTimeout(() => {
            this.setState({ evaluateAnswer: "" });
        }, 1000);

        fetch('/server/countClicks/nm').catch(() => {});
    }

    handleNameChange = (textPokemon) => {
        this.setState({textPokemon})
    }

    showPreviousPokemon = () => {
        this.setState(prevState => {
            const history = prevState.last10Pokemon.slice();
            const previousId = history.pop();
            const previous = Pokemon.find(pokemon => pokemon.id === previousId);
            if (!previous) return null;

            return {
                last10Pokemon: history,
                count: previousId,
                imageReady: previousId === prevState.count && prevState.imageReady,
                nextId: null,
                textPokemon: "",
                disableInput: true,
                answer: previous.names[this.props.lang]
            };
        });
    }

    render() {
        const { listPokemon, count, imageReady, nextId, chosenGen} = this.state;
        const answerDisabled = !imageReady || this.state.disableInput;
        const actualPokemonObj = Pokemon.find(x => x.id === count);
        const langKey = this.props.lang;
        const generation = this.state.sortedIdPokemon === 2 ? chosenGen : null;
        const pool = pokemonPool(this.state.sortedIdPokemon, chosenGen);
        const known = new Set(listPokemon[langKey] ?? []);
        const remaining = pool.filter(pokemon => !known.has(pokemon.id));
        const found = pool.length - remaining.length;
        const t = (key, params) => getLocalizedString(langKey, key, params);

        return (
            <div className="appDomain">
                {!!this.props.stats && <Navigate to={'..'} replace={true}/>}
                <GameProgress lang={langKey} game={getLocalizedString(langKey, "nameGame")}
                              found={found} total={pool.length} resetCount={known.size}
                              resetNote={generation ? t("resetAllGenerations") : null} onReset={this.resetProgression} />
                <div className={"containerForm"}>
                    <form id="pokemon-query" className={`formPokemon ${this.state.evaluateAnswer}`} onSubmit={this.submitAnswer}>
                        <div className={"containerImg"}>
                            <div className={"borderImg"}>
                                {count === -1 ? (
                                    <em>{generation ? t("generationComplete", { number: generation }) : t("nameComplete")}</em>
                                ) : actualPokemonObj && (
                                    <QuizImage
                                        key={count}
                                        id={count}
                                        nextId={nextId}
                                        lang={langKey}
                                        ready={imageReady}
                                        onReady={() => this.setState({ imageReady: true })}
                                    />
                                )}
                            </div>
                        </div>

                        <div className="input-button-wrapper">
                            {this.state.answer && <em>{t("answer", { name: this.state.answer })}</em>}
                            <div className="autocomplete-container">
                                <Autocomplete lang={langKey} suggestions={remaining.map(item => item.names[langKey])}
                                              showSuggestion={this.state.autocompleteOpt}
                                              name={this.state.textPokemon}
                                              onNameChange={this.handleNameChange}
                                              disableInput={answerDisabled}/>
                            </div>
                            <Arrow
                                id="left"
                                text={t("back")}
                                display={this.state.last10Pokemon.length ? undefined : "none"}
                                onClick={this.showPreviousPokemon}
                            />
                            <Arrow id="right" text={t("pass")} onClick={() => {
                                if (!imageReady || !actualPokemonObj) return;
                                this.handlePokemonChoice(this.state.sortedIdPokemon);
                                this.setState(prevState => ({
                                    answer: actualPokemonObj.names[langKey].toUpperCase(),
                                    last10Pokemon: [...prevState.last10Pokemon, count].slice(-10)

                                }));
                            }}/>

                            <button title={t("submit")} aria-label={t("submit")} id="queryPokemon" disabled={answerDisabled} type="submit" />
                        </div>

                    </form>
                </div>

                <div className="selectionMode">

                    <ShareSocialMedia lang={langKey} nbPokemonUser={found} nbPokemon={pool.length} generation={generation}/>

                    <div className="radioDisplayCurrentPokemon">
                        <b>{getLocalizedString(this.props.lang, 'labelDisplayPokemon')['autocomplete']}</b>
                        <input
                            type="checkbox"
                            id="autocompletion-option"
                            checked={this.state.autocompleteOpt}
                            onChange={() => this.setState({autocompleteOpt : !this.state.autocompleteOpt})}
                        />
                        <b>{getLocalizedString(this.props.lang, 'displayPokemon')}</b>
                        <span>
                            <input
                                type="radio"
                                id="randomMode"
                                checked={this.state.sortedIdPokemon === 0}
                                onChange={() => this.handlePokemonChoice(0, true)}
                            />
                            <label htmlFor="randomMode">{getLocalizedString(this.props.lang, "labelDisplayPokemon")['random']}</label>
                        </span>
                        <span>
                            <input
                                type="radio"
                                id="orderMode"
                                checked={this.state.sortedIdPokemon === 1}
                                onChange={() => this.handlePokemonChoice(1, true)}
                            />
                            <label htmlFor="orderMode">{getLocalizedString(this.props.lang, "labelDisplayPokemon")['order']}</label>
                        </span>
                        <span>
                            <input
                                type="radio"
                                id="genMode"
                                checked={this.state.sortedIdPokemon === 2}
                                onChange={() => this.handlePokemonChoice(2, true)}
                            />
                             <select
                                 id="gen-number"
                                 title={t("chooseGeneration")}
                                 value={this.state.chosenGen}
                                 onChange={(e) => {
                                     const chosenGen = parseInt(e.target.value, 10);
                                     this.setState({ chosenGen }, () => {
                                         this.handlePokemonChoice(2, true);
                                     });
                                 }}
                             >
                                    {generations.map(id => (<option key={id} value={id}>{id}</option>))}
                             </select>
                            <label htmlFor="genMode">{getLocalizedString(this.props.lang, "labelDisplayPokemon")['gen']}</label>
                        </span>
                    </div>

                </div>

            </div>
        );
    }
}

export default withParams(App);
