import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import Pokemon from "./data/pokemon.json";
import pages from "./data/pages.json";
import CardCollector from "./data/CardCollector.jpg";
import Const from "./utils/Const";
import { getLocalizedString } from "./utils/TranslationData";
import { generationImage, generations } from "./utils/generations";
import "./GenerationProgress.css";

export default function GenerationProgress({ lang }) {
    const [params, setParams] = useSearchParams();
    const generation = Number(params.get("gen"));
    const found = Const.pokedexbyLang({ lang });
    const t = (key, values) => getLocalizedString(lang, key, values);
    const closeModal = () => setParams({}, { replace: true });
    const entries = found.filter(item => item.gen === generation)
        .sort((a, b) => a.name.localeCompare(b.name, lang));

    return (
        <div className="reduceCont">
            <div className="boxGen">
                {generations.map(number => (
                    <button type="button" key={number} className="containerGen"
                            onClick={() => setParams({ gen: String(number) })}>
                        <img src={generationImage(number)} alt="" />
                        <em>{t("generation", { number })}</em>
                        <em>{t("progress")} {found.filter(p => p.gen === number).length} / {Pokemon.filter(p => p.gen === number).length}</em>
                    </button>
                ))}
                <Link className="containerGen" to={`/${lang}${pages.pokedex.path}`}>
                    <img src={CardCollector} alt="" />
                    <em>{t("total")}</em>
                    <em>{found.length} / {Pokemon.length}</em>
                </Link>
            </div>
            {generations.includes(generation) && (
                <div className="modalOverlay" onClick={closeModal}>
                    <div className="modalContent" role="dialog" aria-modal="true"
                         aria-label={t("generation", { number: generation })}
                         onClick={event => event.stopPropagation()}>
                        {!entries.length && <p>{t("emptyPokedex")}</p>}
                        {entries.map(pokemon => (
                            <div key={pokemon.id} className="pokemonDisplay">
                                <img src={require(`./images/${pokemon.id}.png`)} alt={pokemon.name} />
                                <p>{pokemon.name.toUpperCase()}</p>
                            </div>
                        ))}
                        <button type="button" className="closeButton" onClick={closeModal} aria-label={t("close")}>×</button>
                    </div>
                </div>
            )}
        </div>
    );
}
