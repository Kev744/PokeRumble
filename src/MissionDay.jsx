import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import QuizImage from "./QuizImage";
import Pokemon from "./data/pokemon.json";
import pages from "./data/pages.json";
import Autocomplete from "./Autocomplete";
import Arrow from "./Arrow";
import ShareSocialMedia from "./ShareSocialMedia";
import { getLocalizedString } from "./utils/TranslationData";
import "./MissionDay.css";

const byId = new Map(Pokemon.map(pokemon => [pokemon.id, pokemon]));

async function loadDay(day) {
    const response = await fetch(day == null ? "/server/daily-mission" : `/server/daily-mission/${day}`);
    if (!response.ok) throw new Error("Mission unavailable");
    const data = await response.json();
    if (!Array.isArray(data.message) || data.message.length !== 9) throw new Error("Incomplete mission");
    const questions = data.message.map(id => byId.get(id));
    if (questions.some(item => !item)) throw new Error("Unknown Pokémon");
    return { day: data.day ?? day, questions };
}

export default function MissionDay({ lang }) {
    const { id: routeDay } = useParams();
    const { search } = useLocation();
    const query = new URLSearchParams(search);
    const id = routeDay ?? query.get("id_day") ?? query.get("day") ?? undefined;
    const navigate = useNavigate();
    const [latest, setLatest] = useState(null);
    const [mission, setMission] = useState(null);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const day = id === undefined ? latest?.day : Number(id);
    const path = `/${lang}${pages.dailyMission.path}`;
    const t = key => getLocalizedString(lang, key);

    useEffect(() => {
        let active = true;
        setFailed(false);
        setLatest(null);
        loadDay().then(data => {
            if (!Number.isInteger(data.day) || data.day < 0) throw new Error("Invalid day");
            if (active) setLatest(data);
        }).catch(() => { if (active) setFailed(true); });
        return () => { active = false; };
    }, [attempt]);

    useEffect(() => {
        if (!latest) return;
        if (id === undefined || !/^\d+$/.test(id) || day > latest.day) {
            navigate(`${path}/${latest.day}`, { replace: true });
            if (id === undefined) fetch('/server/countClicks/md').catch(() => {});
            return;
        }

        let active = true;
        setFailed(false);
        setMission(null);
        if (day !== latest.day) {
            loadDay(day).then(data => {
                if (data.day !== day) throw new Error("Wrong mission");
                if (active) setMission(data);
            }).catch(() => { if (active) setFailed(true); });
        }
        return () => { active = false; };
    }, [latest, id, day, path, navigate]);

    const selected = latest && (day === latest.day ? latest : mission?.day === day ? mission : null);
    return (
        <div className="questDay">
            {failed ? (
                <div role="alert">
                    <p>{t("missionError")}</p>
                    <button type="button" onClick={() => setAttempt(value => value + 1)}>{t("imageRetry")}</button>
                    {latest && day !== latest.day && (
                        <button type="button" onClick={() => navigate(path)}>{t("today")}</button>
                    )}
                </div>
            ) : selected ? (
                <MissionQuiz key={day} lang={lang} day={day} lastDay={latest.day}
                             questions={selected.questions} goTo={number => navigate(`${path}/${number}`)} />
            ) : <p role="status">{t("loading")}</p>}
        </div>
    );
}

function MissionQuiz({ lang, day, lastDay, questions, goTo }) {
    const [input, setInput] = useState("");
    const [ready, setReady] = useState(false);
    const [answers, setAnswers] = useState([]);
    const current = questions[answers.length];
    const found = answers.filter(Boolean).length;
    const t = (key, params) => getLocalizedString(lang, key, params);

    function submit(event) {
        event.preventDefault();
        if (!ready || !current) return;
        const correct = input.trim().toLowerCase() === current.names[lang].toLowerCase();
        setAnswers([...answers, correct]);
        setReady(false);
        setInput("");
    }

    return (
        <>
            <div className="img-arrow-container">
                {day > 0 && <Arrow id="leftDaily" onClick={() => goTo(day - 1)} text={t("previousDay")} />}
                {day < lastDay && <Arrow id="rightDaily" onClick={() => goTo(day + 1)} text={t("nextDay")} />}
                {current ? (
                    <QuizImage key={answers.length} id={current.id} nextId={questions[answers.length + 1]?.id}
                               lang={lang} ready={ready} onReady={() => setReady(true)} />
                ) : (
                    <p className="mission-result">{t("dailyResult", { found, total: questions.length })}</p>
                )}
            </div>
            {current ? (
                <form className="input-button-wrapper" onSubmit={submit}>
                    <div className="autocomplete-container">
                        <Autocomplete lang={lang} name={input} onNameChange={setInput} disableInput={!ready} />
                    </div>
                    <button id="missionButton" type="submit" disabled={!ready}>{t("submit")}</button>
                </form>
            ) : (
                <ShareSocialMedia lang={lang} nbPokemonUser={found} nbPokemon={questions.length} day={day} />
            )}
            <div className="wrapper-info-progression">
                <div className="progression">
                    {questions.map((pokemon, i) => (
                        <p key={i}>
                            {i < answers.length && (
                                <span className={answers[i] ? "right" : "wrong"}>{answers[i] ? "✓" : "✕"}</span>
                            )}
                        </p>
                    ))}
                </div>
            </div>
        </>
    );
}
