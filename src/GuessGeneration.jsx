import React from "react";
import { generationImage } from "./utils/generations";
import ChoiceQuiz from "./ChoiceQuiz";
import Pokemon from "./data/pokemon.json";
import { getLocalizedString } from "./utils/TranslationData";

const generationQuiz = {
    storageKey: "pokemonGenerations",
    labelKey: "generationQuiz",
    pool: Pokemon.map(pokemon => pokemon.gen),
    answersFor: pokemon => [pokemon.gen]
};

function GenerationIcon({ generation }) {
    return (
        <span className="generation-icon">
            <img src={generationImage(generation)} alt="" />
        </span>
    );
}

export default function GuessGeneration({ lang }) {
    return (
        <ChoiceQuiz lang={lang} quiz={generationQuiz}
                    labelFor={number => getLocalizedString(lang, "generationLabel", { number })}
                    renderIcon={number => <GenerationIcon generation={number} />} />
    );
}
