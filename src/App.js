import './App.css';
import Pokemon from './data/pokemon.json';
import Arrow from './Arrow';
import React from 'react';
import Autocomplete from "./Autocomplete";
import Dialog2 from "./Dialog2";
import {encryptStorage} from "./utils/storage";
import {getLocalizedString} from "./utils/TranslationData"
import ShareSocialMedia from "./ShareSocialMedia";
import {Navigate, useParams} from "react-router-dom";

function withParams(Component) {
    return props => <Component {...props} stats={useParams().stats} />;

}

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 1,
            textPokemon : "",
            evaluateAnswer : "",
            listPokemon : [],
            disableInput : false,
            remaining: 0,
            dialogDel: React.createRef(),
            sortedIdPokemon:0,
            answer: null,
            last10Pokemon: [],
            chosenGen : "",
            autocompleteOpt : true
        };
    }

    confirmResetProgression = () => {
        encryptStorage.removeItem('pokemonNorm')
        this.initialPokedex();
        this.setState({ disableInput: false, mode: 0 });
    }

    refreshKnownPokemon(initialList, listFilter) {
        const langKey = this.props?.lang;
        const filterList = listFilter?.[langKey] ?? [];

        if (!Array.isArray(initialList)) {
            return [];
        }

        const filterSet = new Set(filterList);

        const result = initialList.filter(pokemon =>
            !filterSet.has(pokemon.id)
        );

        this.setState({ remaining: result.length });
        return result;
    }

    handlePokemonChoice(sortedIdPokemon, updateState = false) {

        if (sortedIdPokemon === 0) {
            this.randomPokemon();
        }

        else if (sortedIdPokemon === 1) {
            this.byOrderPokemon(updateState)

        }

        else {
            const chosenGen = this.state.chosenGen || 1;

            this.setState({ chosenGen }, () => {
                this.pokemonByGen(chosenGen, updateState);
            });
        }

        if (updateState) {
            this.setState({ sortedIdPokemon }, () => {this.handleStop(false)});
        }
    }

    randomPokemon()  {
        const notKnownPokemon = this.refreshKnownPokemon(Pokemon, this.state.listPokemon)
        const max = notKnownPokemon.length;
        if (max === 0) {
            this.setState({count : -1, textPokemon : ""})
            return;
        }
        const randomPokemon = notKnownPokemon[Math.floor(Math.random() * max)];
        this.setState({ count: randomPokemon.id, textPokemon: "" });

    }

    byOrderPokemon(updateState = false, listPokemon = Pokemon) {
        const {count} = this.state;
        const notKnownPokemonList = this.refreshKnownPokemon(listPokemon, this.state.listPokemon);
        const max = notKnownPokemonList.length;

        if (max === 0) {
            this.setState({count : -1, textPokemon : ""})
            return;
        }

        if (updateState) {
            this.setState({ count: notKnownPokemonList[0]?.id });
        }
        else {
            const nextIndex = notKnownPokemonList.findIndex(x => x.id > count) ;
            const nextPokemon =  (nextIndex === -1) ? notKnownPokemonList[0] : notKnownPokemonList[nextIndex];
            this.setState({ count: nextPokemon?.id, textPokemon: ""});
        }

    }

    pokemonByGen(nbGen, updateState) {
        const allPokemonGen = Pokemon.filter(x => (x['gen'] === nbGen))
        const notKnownPokemon = this.refreshKnownPokemon(allPokemonGen, this.state.listPokemon)
        const max = notKnownPokemon.length;
        if (max === 0) {
            this.setState({count : -1, textPokemon : ""})
            return;
        }

        if(updateState) {
            const firstPokemonGen = notKnownPokemon[0]?.id;
            this.setState({count: firstPokemonGen});
        }
        else {
            this.byOrderPokemon(updateState, allPokemonGen);
        }
    }

    initialPokedex = () => {
        this.setState({ listPokemon: this.state.mode === 0 ? (
                encryptStorage.getItem('pokemonNorm', false)
                ||
                []
            ) : []}, () =>
        {this.randomPokemon();
        });
    }

    componentDidMount() {
        this.initialPokedex();
    }

    componentDidUpdate(prevProps, prevState) {
        if(prevState.mode !== this.state.mode) {
            this.initialPokedex();
        }
        if(prevProps.lang !== this.props.lang) {
            this.handlePokemonChoice(this.state.sortedIdPokemon)
        }
    }

    async validatePokemon(real_pokemon, input_pokemon) {
        const pokemonId = this.state.count;
        const langKey = this.props.lang;
        const isCorrect = real_pokemon.toLowerCase() === input_pokemon.toLowerCase();

        if (isCorrect) {
            this.setState(prevState => {
                const updatedList = {
                    ...prevState.listPokemon,
                    [langKey]: [
                        ...(prevState.listPokemon[langKey] || []),
                        pokemonId
                    ]
                };

                if (prevState.mode === 0) {
                    encryptStorage.setItem('pokemonNorm', JSON.stringify(updatedList));
                }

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

        await fetch('/server/countClicks/nm');
    }

    handleNameChange = (textPokemon) => {
        this.setState({textPokemon})
    }

    handleStop = (disableInput) =>  {
        this.setState({disableInput})
    }

    filterPokemonById = (listPokemon, userPokemon, lang) => {
       return listPokemon
           .filter(pkLang => !userPokemon[lang]?.some(x => x === pkLang.id))
           .map((x) => x['names'][lang])
    }

    render() {
        const { remaining, listPokemon, count} = this.state;
        const actualPokemonObj = Pokemon.find(x => x.id === count);
        const langKey = this.props.lang;
        const situationMode = this.state.mode === 0 ? 'Normal' : 'Record';
        const genMax = 9;

        return (
            <div className="appDomain">

                {!!this.props.stats && <Navigate to={'..'} replace={true}/>}
                <em style={{"position" : "absolute", "right" : "0"}}>  {getLocalizedString(this.props.lang, "remainingPokemon", { count: remaining })}</em>
                <div className={"containerForm"}>
                    <form id="pokemon-query" className={`formPokemon ${this.state.evaluateAnswer}`} onSubmit={(e) => e.preventDefault()}>
                        <div className={"containerImg"}>
                            <div className={"borderImg"}>
                                {
                                    this.state.count === -1 ? <em> You have found all possible Pokemon
                                            {!this.state.chosenGen ? <></> : <> for the generation n°{this.state.chosenGen} </>} </em> :
                                    <img
                                            src={require(`./images/${actualPokemonObj.id}.png`)}
                                            alt={"not found"}
                                        />

                                }
                            </div>
                        </div>

                        <div className="input-button-wrapper">
                            {this.state.answer && <em> Answer : {this.state.answer} </em>}
                            <div className="autocomplete-container">
                                <Autocomplete suggestions={this.filterPokemonById(Pokemon, listPokemon,  langKey)}
                                              showSuggestion={this.state.autocompleteOpt}
                                              name={this.state.textPokemon}
                                              onNameChange={this.handleNameChange}
                                              disableInput={this.state.disableInput}/>
                            </div>
                            <Arrow
                                id="left"
                                text="Back"
                                display={this.state.back}
                                onClick={() => {
                                    let previousCount; // we'll capture it outside setState so callback can use it

                                    this.setState(prevState => {
                                        const last10Pokemon = [...prevState.last10Pokemon];
                                        previousCount = last10Pokemon.pop();

                                        return {
                                            last10Pokemon,
                                            back: previousCount ? prevState.back : 'none',
                                        };
                                    }, () => {
                                        if (previousCount) {
                                            this.handleStop(true);

                                            const pokemon = Pokemon.find(p => p.id === previousCount);
                                            if (pokemon) {
                                                this.setState({
                                                    count: previousCount,
                                                    answer: pokemon.names[langKey] || '',
                                                });
                                            } else {
                                                console.warn(`No Pokémon found with id ${previousCount}`);
                                            }
                                        }
                                    });
                                }}
                            />
                            <Arrow id="right" text="Pass" onClick={() => {
                                    this.handlePokemonChoice(this.state.sortedIdPokemon)
                                    this.setState(prevState => ({
                                        answer: actualPokemonObj['names'][langKey].toUpperCase(),
                                        last10Pokemon: [...prevState.last10Pokemon, actualPokemonObj['id']],
                                        back: 'true'
                                    }))
                                    this.handleStop(false)}}/>

                            <button title={"Guess the Pokemon !"} id={"queryPokemon"} onClick= { () => this.validatePokemon(actualPokemonObj['names'][langKey], this.state.textPokemon)} type={"submit"}/>
                        </div>

                    </form>
                </div>

                <div className="selectionMode">

                    <ShareSocialMedia lang={langKey} nbPokemonUser={listPokemon.length} nbPokemon={Pokemon.length} contentKey={'appTitle'}/>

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
                                 title="Choose your generation"
                                 value={this.state.chosenGen}
                                 onChange={(e) => {
                                     const chosenGen = parseInt(e.target.value, 10);
                                     this.setState({ chosenGen }, () => {
                                         this.handlePokemonChoice(2, true);
                                     });
                                 }}
                             >
                                    {Array.from({length: genMax}, (_,i) => (i+1).toString()).map(id => (<option key={id} value={id}>{id}</option>))}
                             </select>
                            <label htmlFor="genMode">{getLocalizedString(this.props.lang, "labelDisplayPokemon")['gen']}</label>
                        </span>
                    </div>

                    <em style={{marginTop: '10px'}}>{getLocalizedString(this.props.lang, 'or')}</em>

                    <button
                        type="button"
                        onClick={() => this.state.dialogDel.current.openDialog()}
                    >
                        {getLocalizedString(this.props.lang, 'deleteProgressionButton',{mode : situationMode})}
                    </button>
                </div>

                <Dialog2 ref={this.state.dialogDel}>
                    <div className="dialog-header">
                        <p> {getLocalizedString(this.props.lang,"deleteProgression")} </p>
                    </div>
                    <div className="dialog-buttons">
                       <button type={"reset"} style={{padding: "5px", margin: "2px", background: 'greenyellow', cursor: 'pointer'}} onClick={() => {this.state.dialogDel.current.closeDialog(); this.confirmResetProgression()}}> Reset </button>
                    </div>
                </Dialog2>

            </div>
        );
    }
}

export default withParams(App);
