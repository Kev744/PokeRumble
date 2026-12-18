import React from "react";
import ChoiceQuiz from "./ChoiceQuiz";
import Pokemon from "./data/pokemon.json";
import TypeIcon from "./TypeIcon";
import { getLocalizedString } from "./utils/TranslationData";

const typeQuiz = {
    storageKey: "pokemonTypes",
    labelKey: "typeQuiz",
    pool: Pokemon.flatMap(pokemon => pokemon.types),
    answersFor: pokemon => pokemon.types
};

export default function GuessType({ lang }) {
    const names = getLocalizedString(lang, "typeNames");
    return (
        <ChoiceQuiz lang={lang} quiz={typeQuiz}
                    labelFor={type => names[type]}
                    renderIcon={type => <TypeIcon type={type} />} />
    );
}
