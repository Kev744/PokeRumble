import React, { useState } from "react";
import pages from "./data/pages.json";
import Pokemon from "./data/pokemon.json";
import QuizImage from "./QuizImage";
import GameProgress from "./GameProgress";
import { encryptStorage } from "./utils/storage";
import { getLocalizedString } from "./utils/TranslationData";
import "./ChoiceQuiz.css";

function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function startRound(queue, quiz) {
    if (!queue.length) return { queue, choices: [], selected: null };

    // Only the first answer is offered. All valid answers are excluded from the decoys.
    const valid = quiz.answersFor(queue[0]);
    const answer = valid[0];
    const choices = [answer];
    let pool = quiz.pool.filter(option => !valid.includes(option));

    // Repeated entries weight each draw by frequency. Remove all copies after a draw.
    while (choices.length < 3) {
        const option = pool[Math.floor(Math.random() * pool.length)];
        choices.push(option);
        pool = pool.filter(value => value !== option);
    }
    return { queue, answer, choices: shuffle(choices), selected: null };
}

export default function ChoiceQuiz({ lang, quiz, labelFor, renderIcon }) {
    const storageKey = `${quiz.storageKey}-${lang}`;
    const page = pages[quiz.labelKey];
    const labels = getLocalizedString(lang, quiz.labelKey);
    const shared = getLocalizedString(lang, "choiceQuiz");
    const [found, setFound] = useState(() => {
        const saved = encryptStorage.getItem(storageKey, false);
        return new Set(Array.isArray(saved) ? saved : []);
    });
    const [round, setRound] = useState(() =>
        startRound(shuffle(Pokemon.filter(pokemon => !found.has(pokemon.id))), quiz)
    );
    const [ready, setReady] = useState(false);
    const { queue, answer, choices, selected } = round;
    const current = queue[0];
    const answered = selected !== null;
    const complete = found.size === Pokemon.length;

    function choose(option) {
        if (!ready || answered) return;
        setRound({ ...round, selected: option });
        if (option === answer) {
            const updated = new Set(found).add(current.id);
            setFound(updated);
            encryptStorage.setItem(storageKey, JSON.stringify([...updated]));
        }
    }

    function advance() {
        const remaining = queue.slice(1);
        if (selected !== answer) remaining.push(current);
        setReady(remaining[0] === current);
        setRound(startRound(remaining, quiz));
        const canonicalName = quiz?.storageKey?.replace('pokemon', '').toLowerCase().substring(0, 2) ?? "nm";
        fetch(`/server/countClicks/${canonicalName}`).catch(() => {});
    }

    function reset() {
        encryptStorage.removeItem(storageKey);
        const fresh = shuffle(Pokemon);
        setFound(new Set());
        setReady(ready && fresh[0] === current);
        setRound(startRound(fresh, quiz));
    }

    return (
        <main className="choice-game">
            <h1>{complete ? labels.complete : labels.prompt}</h1>
            <GameProgress lang={lang} game={(page[lang] ?? page.en).title} found={found.size} total={Pokemon.length} onReset={reset} />

            {current && (
                <div className="choice-board">
                    <div className="choice-portrait">
                        <QuizImage key={current.id} id={current.id} nextId={queue[1]?.id}
                                   lang={lang} ready={ready} onReady={() => setReady(true)} />
                    </div>
                    <div className="choice-options" role="group" aria-label={labels.prompt}>
                        {choices.map(option => {
                            const correct = answered && option === answer;
                            const wrong = selected === option && option !== answer;
                            return (
                                <button key={option} type="button" disabled={!ready || answered}
                                        className={`choice-option${correct ? " is-correct" : wrong ? " is-wrong" : ""}`}
                                        onClick={() => choose(option)}>
                                    <span className="choice-disc">
                                        {renderIcon(option)}
                                        {(correct || wrong) && <span className="answer-mark" aria-hidden="true">{correct ? "✓" : "×"}</span>}
                                    </span>
                                    {labelFor(option)}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            <div className="choice-result" role="status">
                {answered && (
                    <>
                        <strong>{selected === answer ? shared.correct : shared.incorrect}</strong>
                        {" "}{current.names[lang]} · {labelFor(answer)}
                    </>
                )}
            </div>
            {answered && !complete && (
                <button className="choice-next" type="button" onClick={advance}>{shared.next} →</button>
            )}
        </main>
    );
}
