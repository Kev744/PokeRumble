import React from "react";
import { Link } from "react-router-dom";
import App from "./App";
import GuessType from "./GuessType";
import GuessGeneration from "./GuessGeneration";
import pages from "./data/pages.json";
import { getLocalizedString } from "./utils/TranslationData";

const components = { app: App, typeQuiz: GuessType, generationQuiz: GuessGeneration };

const icons = {
    app: <span aria-hidden="true">Aa</span>,
    typeQuiz: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 1 4 5v6c0 5 3 9 8 12 5-3 8-7 8-12V5Zm1 4-1 6h4l-6 8 1-6H8Z" fillRule="evenodd"/>
        </svg>
    ),
    generationQuiz: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />
        </svg>
    )
};

export const games = Object.entries(pages)
    .filter(([, page]) => page.game && page.enabled !== false)
    .map(([id, page]) => ({ id, path: page.path, Game: components[id] }));

export default function GameSelector({ lang, current }) {
    return (
        <div className="game-selector">
            {games.map(({ id, path }) => (
                <Link key={id} to={`/${lang}${path}`} aria-current={current === id ? "page" : undefined}>
                    {icons[id]}
                    {id === "app" ? getLocalizedString(lang, "nameGame") : (pages[id][lang] ?? pages[id].en).title}
                </Link>
            ))}
        </div>
    );
}
