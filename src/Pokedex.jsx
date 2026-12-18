import React from 'react';
import './Pokedex.css'
import { getLocalizedString } from "./utils/TranslationData";
import Const from './utils/Const'

function Pokedex(props) {

    const pokedex = Const.pokedexbyLang(props)

    if (!pokedex.length)
        return (<em>{getLocalizedString(props.lang, "emptyPokedex")}</em>)

    return (
        <div className="pokedex">
            {pokedex.map((pokemon) => (
                <div id="container" key={pokemon.id}>
                    <img src={require(`./images/${pokemon.id}.png`)} alt={pokemon.name} />
                    <p>{pokemon.name.toUpperCase()}</p>
                </div>

                ))}
        </div>
    );
}


export default Pokedex;
