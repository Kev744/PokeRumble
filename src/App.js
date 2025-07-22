import './App.css';
import Pokemon from './data/pokemon.json';
import Arrow from './Arrow';
import React from 'react';
import Autocomplete from "./Autocomplete";
import {Fragment} from "react";
import Timer from "./Timer";
import Dialog2 from "./Dialog2";
import Const from "./utils/Const";
import {encryptStorage} from "./utils/storage";
import {getLocalizedString} from "./utils/TranslationData"
import ShareSocialMedia from "./ShareSocialMedia";
import {Navigate, useNavigate, useParams} from "react-router-dom";

function withParams(Component) {
    return props => <Component {...props} stats={useParams().stats} navigate={useNavigate()} />;

}

// eslint-disable-next-line no-undef
class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 1,
            textPokemon : "",
            evaluateAnswer : "",
            listPokemon : [],
            disableInput : false,
            displayBackArrow: true,
            displayElem: {pokemon: true},
            timer: null,
            dialogDel: React.createRef(),
            dialogAsk : React.createRef(),
            dialogInit: React.createRef(),
            buttonStop : React.createRef(),
            mode: 0,
            email:"",
            incrementCountToPokemonIndex: 0,
            defilementPokemon:0,
            answer: null,
            last10Pokemon: [],
            isReset: false,
        };
    }


    confirmResetProgression = () => {
        const modeName = Const.getModeName(this.state.mode)
        encryptStorage.removeItem(modeName)
        this.initialPokedex();
        if(this.state.mode===1) {
            this.setState( { isReset : true})
            this.state.buttonStop.current.resetTimer()
        }
        this.setState({disableInput : false}, () => {this.updateDisplayFormStatus( true);
            this.changeMode(0)});
    }

    refreshKnownPokemon(initialList, listFilter) {
        const langKey = this.props.lang === 0 ? "french_name" : this.props.lang === 1 ? "english_name" : "german_name";
        return initialList.filter(y => listFilter.map(x => x[langKey]).indexOf(y[langKey]) === -1);
    }

    selectDefilementPokemon(stateDefilement) {
        if (stateDefilement === 0) {
            this.randomPokemon();
        } else {
            const { incrementCountToPokemonIndex } = this.state;
            this.byOrderPokemon(incrementCountToPokemonIndex);
        }

        this.setState({ defilementPokemon: stateDefilement });
    }


    randomPokemon()  {
        const min = 0;
        const max = this.refreshKnownPokemon(Pokemon, this.state.listPokemon).length - 1;
        const rand = Math.floor(min + Math.random() * (max - min));
        const actualPokemonId = Pokemon.find(x => x.id === this.refreshKnownPokemon(Pokemon, this.state.listPokemon)[rand].id)
        if (max === 0) {
            this.setState({count : -1})
            return;
        }
        this.setState({ count: actualPokemonId['id'], textPokemon : ""});

    }

    byOrderPokemon(id) {
        const max = this.refreshKnownPokemon(Pokemon, this.state.listPokemon).length - 1;
        let newId = id;

        if(id < 0) {
            newId = max + id;
            this.setState({incrementCountToPokemonIndex : newId});
        }

        if (max === 0) {
            this.setState({count : -1})
            return;
        }

        this.setState((prevState) => {

            const pokemonById = this.refreshKnownPokemon(Pokemon, prevState.listPokemon)[newId]

            return { count: pokemonById['id'], textPokemon : ""}
        });

    }

    initialPokedex = () => {
        const modeName = Const.getModeName(this.state.mode)
        this.setState({ listPokemon: encryptStorage.getItem(modeName, false) || []}, () =>
        {this.randomPokemon(); this.props.changeMode(this.state.mode);
        });
    }

    componentDidMount() {
        this.initialPokedex();
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        if(prevState.displayElem.pokemon !== this.state.displayElem.pokemon) {
            this.randomPokemon();
        }
        if(prevState.mode !== this.state.mode) {
            this.initialPokedex();
            this.changeMode(this.state.mode);
        }
        if(prevProps.lang !== this.props.lang) {
            this.selectDefilementPokemon(this.state.defilementPokemon)
        }
    }

    async validatePokemon(real_pokemon, input_pokemon) {
        const actualPokemon = Pokemon.find(x => x.id === this.state.count)
        if (real_pokemon.toLowerCase() === input_pokemon.toLowerCase()) {
            const modeName = Const.getModeName(this.state.mode)
            this.setState({evaluateAnswer : 'correct', answer : null})
            setTimeout(r => r, 1000);
            this.setState(prevState => {
                const langKey = this.props.lang === 0 ? "french_name" : this.props.lang === 1 ? "english_name" : "german_name";
                const newPokemon = (() => {
                    const existingIndex = prevState.listPokemon.findIndex(x => x.id === actualPokemon.id);
                    if (existingIndex !== -1) {
                        // Update the existing Pokémon
                        const updatedList = [...prevState.listPokemon];
                        updatedList[existingIndex][langKey] = actualPokemon[langKey];
                        return updatedList;
                    } else {
                        // Add the new Pokémon
                        return [
                            ...prevState.listPokemon,
                            { id: actualPokemon.id, [langKey]: actualPokemon[langKey], gen: actualPokemon.gen }
                        ];
                    }
                })();
                encryptStorage.setItem(modeName, JSON.stringify(newPokemon))
                encryptStorage.setItem('timer', this.state.timer)
                //localStorage.setItem('hs', encryptStorage.hash(JSON.stringify({timer : this.state.timer, pokemon : newPokemon})))

                return {listPokemon: newPokemon}
            })
        } else {
            const notKnownIndex = actualPokemon.id;

            this.setState(prevState => ({
                last10Pokemon :  [...prevState.last10Pokemon, notKnownIndex].slice(-10),
                incrementCountToPokemonIndex : prevState.incrementCountToPokemonIndex + 1,
                evaluateAnswer: "incorrect",
                answer : real_pokemon.toUpperCase()
            }))

            setTimeout(r => r, 1000);

        }

        await this.selectDefilementPokemon(this.state.defilementPokemon)

        setTimeout(() => {
            this.setState({ evaluateAnswer: "" });
        }, 1000);


        await fetch('/server/countClicks/nm')
    }


    updateDisplayFormStatus = (togglePoke) => {
        this.setState({
            displayElem : {
                pokemon : togglePoke
            }
        })
    }

    handleNameChange = (textPokemon) => {
        this.setState({textPokemon})
    }

    handleStop = (disableInput) =>  {
        this.setState({disableInput})
    }

    pokemonLang = (listPokemon, userPokemon, lang) => {
       return listPokemon.map((x) => x[lang])
           .filter(pkLang => !userPokemon.map(x => x[lang]).includes(pkLang))
    }

    setTimer = (timer) => {
        this.setState({timer})
    }

    sendForm = async () => {
        try {
            const url = `/server/record`;
            const email = this.state.email.trim();
            const nickname = this.state.nickname;
            const langKey = this.props.lang;
            const langName = this.props.lang === 0 ? "french_name" : this.props.lang === 1 ? "english_name" : "german_name";

            const pokemons = () => {
                return this.state.listPokemon.filter(x => {
                    const k = Object.keys(x);
                    return k.includes(langName)
                }).length
            }

            const nbPok = await pokemons();


            await this.claimToken({nbPok, langKey, email});


            const response = await fetch(url);
            const data = await response.json();


            const emailExists = await data.message.some(entry => entry.email === email);

            const formData = await ({
                nickname,
                email,
            });

            const method = await emailExists ? 'PATCH' : 'POST';

            const add_user_record_response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if(add_user_record_response.ok) {
                this.props.navigate('./leaderboard')
            }

        }
        catch (error) {
            console.error('Request failed', error);
        }
    }

    handleDialogSubmit = (e) => {
        e.preventDefault();
        /*
        const timer = encryptStorage.getItem("timer", false);
        const pokemonRec = encryptStorage.getItem("pokemonRec", false);

        const hashData = JSON.stringify({ timer, pokemon: pokemonRec });
        const computedHash = encryptStorage.hash(hashData);
        const savedHash = localStorage.getItem("hs");

        const isDataEmpty = !timer && !pokemonRec;
        const isSameHash = computedHash === savedHash;

        if (isDataEmpty || isSameHash) {
            this.state.dialogInit.current.closeDialog();
            this.handleStop(false);
        } else {
            this.confirmResetProgression();
            this.state.dialogInit.current.closeDialog();
        }
        */

        this.state.dialogInit.current.closeDialog();
        this.handleStop(false);

        this.state.buttonStop.current.startTimer();
    };

    changeMode = (mode) => {
        this.setState({mode})
        this.props.changeMode({mode})
    }

    timerToISOTime = (timer) => {
        const hours = Math.floor(timer / 3600) % 24
        const minutes = Math.floor( timer / 60) % 60
        const seconds = timer % 60
        return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    }

    checkLength = (e, nb) => {

        /*
        const range = (start, stop, step) => Array.from({length : Math.ceil(((stop - start) / step))}, (_,i) => start + i * step)
        const mileStone = range(50, Pokemon.length, 50)
        const progression = (nb) => {
            return mileStone.filter(x => x < nb).slice(-1)
        }

        if (nb <= 50) {
            alert("You need to find 50 Pokemon in order to save")
            ///e.preventDefault();
            this.updateDisplayFormStatus(true, false);
        }
        */
        this.state.buttonStop.current.stopTimer();
        this.setState({email1 : encryptStorage.getItem('dataRecord', false) || '',
            email2 : encryptStorage.getItem('dataRecord', false) || ''})
        this.updateDisplayFormStatus(false, true);
        /*
        else if (nb === progression(nb)) {
            alert(`You have found ${nb} Pokemon`)
            this.updateDisplayFormStatus(false, true);
         */
        }

    checkBeforeSubmit = () => {

        encryptStorage.setItem("timeSaved", (this.state.ts + 1).toString())
        this.setState({ts : encryptStorage.getItem("timeSaved", false) || 0})
        this.updateDisplayFormStatus(false, true);
        alert(`It remains you ${2 - this.state.ts} number of saving from this round.`)

        if (this.state.ts === 2) {
            this.updateDisplayFormStatus(false, false);
            this.state.dialog.current.setStatusTimerOnForm(true);
            this.setState({mode : 0})
            encryptStorage.removeItem('timeSaved')

        }
    }

    claimToken = async (hash) => {
         await fetch('/server/token', {
             method: 'POST',
             headers: {
                 'Content-Type': 'application/json',
             },
             body: JSON.stringify({hash}),
         })
    }


    render() {
        const { listPokemon, count} = this.state;
        const remaining = this.refreshKnownPokemon(Pokemon, listPokemon).length
        const actualPokemonObj = Pokemon.find(x => x.id === count)
        const langKey = this.props.lang === 0 ? "french_name" : this.props.lang === 1 ? "english_name" : "german_name";
        const situationMode = this.state.mode === 0 ? 'Normal' : 'Record';
        const langId = this.props.lang

        const buttonSwitchMode = (mode) => {
            if(mode === 0) {
                return (
                    <Fragment>
                        <label style={{textAlign : "center"}}>
                            🎁 {getLocalizedString(this.props.lang, 'infoRecord')}
                            <br />
                        </label>
                        <button
                            type="button"
                            style={{
                                color: "#fff",
                                fontSize: "16px",
                                fontWeight: "bold",
                                cursor: "pointer",
                                transition: "0.3s",
                            }}
                            onClick={async () => {
                                this.changeMode(1);
                                this.updateDisplayFormStatus(false)
                                /*
                                if (
                                    !!encryptStorage.getItem('timer') &&
                                    !!encryptStorage.getItem('pokemonRec')
                                ) {
                                    this.state.dialogAsk.current.openDialog()
                                }
                                else {

                                 */
                                this.state.dialogInit.current.openDialog();
                                this.handleStop(true);
                                await fetch('/server/countClicks/re')
                            }}
                        >
                            {getLocalizedString(this.props.lang, 'switchModeButton', { mode: 'Record' })}
                        </button>
                    </Fragment>
                )
            }
            else {
                return (<button
                    type="button"
                    onClick={() => {
                        this.updateDisplayFormStatus(true);
                        this.changeMode(0);
                    }}
                >
                    {getLocalizedString(this.props.lang, 'switchModeButton', {mode : 'Normal'})}
                </button>)
            }
        }

        return (
            <div className="appDomain">

                {!!this.props.stats && <Navigate to={'..'} replace={true}/>}
                <em style={{"position" : "absolute", "right" : "0"}}>  {getLocalizedString(this.props.lang, "remainingPokemon", { count: remaining })}</em>
                <div className={"containerForm"}>
                <form className={`formPokemon ${this.state.evaluateAnswer}`} id="pokemonQuery" onSubmit={(e) => e.preventDefault()}>
                    <div className={"containerImg"}>
                        <div className={"borderImg"}>
                            {
                                this.state.count === -1 ? <em> You have found all possible Pokemon ! If you want to retry, reset your progression by clicking on and don't forget to save you if you are in 'Record' mode </em> :
                                this.state.displayElem.pokemon ? <img
                                        src={require(`./images/${actualPokemonObj.id}.png`)}
                                        alt={"not found"}
                                    /> : <em> No Pokemon to display ! </em>

                            }
                        </div>
                    </div>

                    <div className="input-button-wrapper">
                        {(this.state.mode === 0 && this.state.answer) && <em> Answer : {this.state.answer} </em>}
                        <div className="autocomplete-container">
                            <Autocomplete suggestions={this.pokemonLang(Pokemon, this.state.listPokemon,  langKey)} name={this.state.textPokemon} onNameChange={this.handleNameChange} disableInput={this.state.disableInput}/>
                        </div>
                        <Arrow
                            id="left"
                            text="Back"
                            display={this.state.back}
                            onClick={() => {
                                if (this.state.defilementPokemon === 0) {
                                    this.setState((prevState) => {
                                    const last10Pokemon = [...prevState.last10Pokemon]; // Create a copy to avoid direct mutation
                                    const previousCount = last10Pokemon.pop(); // Remove the last Pokemon
                                    if(previousCount) {
                                        this.handleStop(true);
                                        this.setState({count : previousCount, answer : Pokemon.find(x => x.id === previousCount)[langKey]})}
                                    else {this.setState({back : 'none'})}
                                    return {
                                        last10Pokemon,
                                    };
                                });
                            }
                            else {
                                    this.setState((prevState) => {
                                    const decrementedCount = prevState.incrementCountToPokemonIndex - 1;
                                    this.byOrderPokemon(decrementedCount)
                                    return {incrementCountToPokemonIndex : decrementedCount}
                                    })
                                }
                            }
                        }
                        />
                        <Arrow id="right" text="Pass" onClick={() => {
                            if (this.state.defilementPokemon === 0) {
                                this.randomPokemon();
                                this.setState(prevState => ({
                                    answer: actualPokemonObj[langKey].toUpperCase(),
                                    last10Pokemon: [...prevState.last10Pokemon, actualPokemonObj['id']],
                                    back: 'true'
                                }))
                                this.handleStop(false)
                            }
                            else {
                                this.setState((prevState) => {
                                    const incrementedCount = prevState.incrementCountToPokemonIndex + 1;
                                    this.byOrderPokemon(incrementedCount)
                                    return {
                                        incrementCountToPokemonIndex : incrementedCount,
                                        answer: actualPokemonObj[langKey].toUpperCase(),
                                    }
                                })
                            }
                        }
                        }/>

                        <button title={"Guess the Pokemon !"} id={"queryPokemon"} onClick= { () => this.validatePokemon(this.pokemonLang([actualPokemonObj], this.state.listPokemon, langKey)[0], this.state.textPokemon)} type={"submit"}/>
                    </div>

                </form>
                </div>

                {this.state.mode === 1 && (<Timer
                    ref={this.state.buttonStop}
                    handleTimer={this.handleStop}
                    setTimerApp={this.setTimer}
                    updateForm={this.updateDisplayFormStatus}
                    mode={this.state.mode}
                    isReset={this.state.isReset}
                    user={this.state.email}
                    sendForm={this.sendForm}
                    setReset={(isReset) => this.setState({isReset})}
                />)}

                <div className="selectionMode">

                    {this.state.mode === 0 && buttonSwitchMode(0)}


                    <ShareSocialMedia lang={langId} nbPokemonUser={this.state.listPokemon.length} nbPokemon={Pokemon.length} contentKey={'appTitle'}/>

                    {this.state.mode === 0 && (
                        <div className="radioDisplayCurrentPokemon">
                            <p>{getLocalizedString(this.props.lang, 'displayPokemon')}</p>
                            <span>
        <input
            type="radio"
            id="randomMode"
            checked={this.state.defilementPokemon === 0}
            onChange={() => this.selectDefilementPokemon(0)}
        />
        <label htmlFor="randomMode">{getLocalizedString(this.props.lang, "labelDisplayPokemon")['random']}</label>
      </span>
      <span>
        <input
            type="radio"
            id="orderMode"
            checked={this.state.defilementPokemon === 1}
            onChange={() => this.selectDefilementPokemon(1)}
        />
        <label htmlFor="orderMode">{getLocalizedString(this.props.lang, "labelDisplayPokemon")['order']}</label>
      </span>
      </div>
      )}

                    {this.state.mode === 1 && buttonSwitchMode(1)}

                    <em style={{marginTop: '10px'}}>{getLocalizedString(this.props.lang, 'or')}</em>

                    <button
                        type="button"
                        onClick={() => this.state.dialogDel.current.openDialog()}
                    >
                        {getLocalizedString(this.props.lang, 'deleteProgressionButton',{mode : situationMode})}
                    </button>
                </div>


                <Dialog2 ref={this.state.dialogInit}>
                    <form className="pokemon-dialog-form" onSubmit={this.handleDialogSubmit}>
                        <div className="dialog-header">
                            {getLocalizedString(langId, 'dialogReward')}
                        </div>

                        <div className="dialog-fields">
                            <label htmlFor="nickname">🎮 Nickname</label>
                            <input
                                id="nickname"
                                name="nickname"
                                maxLength={10}
                                required
                                placeholder={getLocalizedString(langId, 'nicknamePlaceholder')}
                                onChange={(e) => this.setState({ nickname: e.target.value })}
                            />

                            <label htmlFor="email">📧 Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                placeholder={getLocalizedString(langId, 'emailPlaceholder')}
                                onChange={(e) => this.setState({ email: e.target.value })}
                            />
                        </div>

                        <div className="dialog-buttons">

                            <button type="submit" className="poke-btn green">
                                ▶ {getLocalizedString(langId, 'start')}
                            </button>

                            <button
                                type="button"
                                className="poke-btn yellow"
                                onClick={() => {
                                    this.state.dialogInit.current.closeDialog();
                                    this.changeMode(0);
                                    this.handleStop(false);
                                    this.updateDisplayFormStatus(true)
                                }}
                            >
                                ⬅ {getLocalizedString(langId, 'dialog').back}
                            </button>

                        </div>
                    </form>

                </Dialog2>
                <Dialog2 ref={this.state.dialogDel}>
                    <div className="dialog-header">
                        <p> {getLocalizedString(this.props.lang,"deleteProgression")} </p>
                    </div>
                    <div className="dialog-buttons">
                       <button type={"reset"} style={{padding: "5px", margin: "2px", background: 'greenyellow', cursor: 'pointer'}} onClick={() => {this.state.dialogDel.current.closeDialog(); this.confirmResetProgression()}}> Reset </button>
                       <button type={"button"} style={{padding: "5px", margin: "2px", background: 'greenyellow', cursor: 'pointer'}} onClick={() => {this.state.dialogDel.current.closeDialog(); if(this.state.mode === 1) {this.state.buttonStop.current.startTimer()}}}> Continue </button>
                       <button type={"button"} style={{padding: "5px", margin: "2px", background: 'greenyellow', cursor: 'pointer'}} onClick={() => {this.state.dialogDel.current.closeDialog(); this.changeMode(0); this.handleStop(false); }}> Back to Normal Mode </button>
                    </div>
                </Dialog2>

                <Dialog2
                    ref={this.state.dialogAsk}
                    resetTimer={() => this.state.buttonStop.current.resetTimer()}
                    clearProgression={this.confirmResetProgression}
                    restartTimer={() => this.state.buttonStop.current.startTimer()}
                    className="pokemon-dialog"
                >
                    <div className="dialog-content">
                        <p className="dialog-warning">
                            ⚠️ {getLocalizedString(langId, 'dialog').warning}
                        </p>

                        <p className="dialog-info">
                            Email: <span className="highlight">{encryptStorage.getItem('userdata', false)}</span><br />
                            {getLocalizedString(langId, 'dialog')['info']['time']}:
                            <span className="highlight"> {this.state.timer} {getLocalizedString(langId, 'sec')} ({this.timerToISOTime(this.state.timer)})</span><br />
                            {getLocalizedString(langId, 'dialog')['info']['count']}: <span className="highlight">
         {this.state.listPokemon?.filter((x) => {
                const k = Object.keys(x);
                return k?.includes(langKey);
            })?.length
        }
                            </span>
      </p>

                        <div className="dialog-buttons">
                            <button className="poke-btn green" onClick={() => this.state.dialogAsk.current.setStatusTimerOnForm(false)}>▶ {getLocalizedString(langId, "dialog").next}</button>
                            <button className="poke-btn red" onClick={() => this.state.dialogAsk.current.setStatusTimerOnForm(true)}>🔄 {getLocalizedString(langId, "dialog").rst}</button>
                            <button className="poke-btn yellow" type="button" onClick={() => { this.state.dialogAsk.current.closeDialog(); this.changeMode(0); this.handleStop(false); this.updateDisplayFormStatus(true)}}>⬅ {getLocalizedString(langId, "dialog").back}</button>
                        </div>
                    </div>
                </Dialog2>


            </div>
        );
    }
}

export default withParams(App);
