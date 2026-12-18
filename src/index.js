import React, { lazy, Suspense, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import GameSelector, { games } from './GameSelector';
import pages from './data/pages.json';
import logo from "./data/LogoPokemon.png";
import japanFlag from "./language_image/jp.svg";
import Pokedex from "./Pokedex";
import GenerationProgress from "./GenerationProgress";
import {getLocalizedString} from "./utils/TranslationData"
import {Link, Routes, Route, BrowserRouter, useLocation, useParams, useNavigate, Navigate} from "react-router-dom";
import Cookies from "js-cookie"
import {Helmet} from "react-helmet";
const About = lazy(() => import("./about"));
const MissionDay = lazy(() => import("./MissionDay"));

function PageMetadata({ lang, location }) {
    const path = location.replace(/\/$/, '') || '/';
    const page = Object.values(pages).find(item => item.path === path)
        ?? (path.startsWith(pages.dailyMission.path + '/') ? pages.dailyMission : pages.app);
    const { title, description } = page[lang] ?? page.en;
    const url = `https://www.pokerumble.com/${lang}${page.path === '/' ? '' : page.path}`;

    return (
        <Helmet>
            <html lang={lang} />
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
        </Helmet>
    );
}

class Index extends React.Component {
    constructor(props) {
        super(props);
        this.state = { isOpenedMenu: false };
    }

    toggleMenu = () => {
        this.setState(previous => ({ isOpenedMenu: !previous.isOpenedMenu }));
    };

    render() {
        const { isOpenedMenu } = this.state;
        const { lang: langId, location, changeLanguage } = this.props;
        const home = games[0] ?? pages.pokedex;
        const routes = [pages.app, pages.pokedex, pages.progression, pages.dailyMission, pages.about];

        const navTemplates = routes.map(({ path: route }, index) =>

            <Link key={route} to={`/${langId}${route}`}>
                {getLocalizedString(langId, 'routesDescription')[index]}
            </Link>
        )


        const navigationBar = (
            <nav id="nav">
                <Link to={`/${langId}/`}>
                    <img src={logo ?? null} className="App-logo" alt="logo" />
                </Link>
                {navTemplates}
                <div className="containerLang">
                    <ul className="langPanel" onClick={changeLanguage}>
                        <li value="fr">
                            <img src={require("./language_image/fr.png") ?? null} alt="FR" />
                        </li>
                        <li value="en">
                            <img src={require("./language_image/uk.png") ?? null} alt="UK" />
                        </li>
                        <li value="de">
                            <img src={require("./language_image/ge.png") ?? null} alt="DE" />
                        </li>
                        <li value="ja">
                            <img src={japanFlag ?? null} alt="日本語" title="日本語" />
                        </li>
                    </ul>
                </div>
            </nav>
        );

        const displayByScreen =
            window.innerWidth < 1000 ? (
                <div
                    className="menu"
                    onClick={this.toggleMenu}
                    style={isOpenedMenu ? {display: 'inline-block'} : { border: "1px solid brown" }}
                >
                    <p>
                        {getLocalizedString(langId, 'menu')}{" "}
                        {isOpenedMenu
                            ? String.fromCodePoint(0x25bc)
                            : String.fromCodePoint(0x25b6)}
                    </p>

                    {isOpenedMenu && navigationBar}

                </div>
            ) : (
                navigationBar
            );

        return (
            <div className="app">
                {displayByScreen}
                <PageMetadata lang={langId} location={location} />
                <Routes>
                    {home.path !== '/' && (
                        <Route path="/" element={<Navigate to={`/${langId}${home.path}`} replace />} />
                    )}
                    {games.map(({ id, path, Game }) => (
                        <Route key={id} path={path === '/' ? '/:stats?' : path} element={
                            <>
                                <GameSelector lang={langId} current={id} />
                                <Game key={langId} lang={langId} />
                            </>
                        } />
                    ))}

                    <Route
                        path={pages.pokedex.path}
                        element={<Pokedex lang={langId} />}
                    />
                    <Route
                        path={pages.progression.path}
                        element={<GenerationProgress lang={langId} />}
                    />

                    <Route
                        path={`${pages.dailyMission.path}/:id?`} element={
                        <Suspense fallback={<div>{getLocalizedString(langId, 'loading')}</div>}>
                            <MissionDay lang={langId} />
                        </Suspense>}
                    />
                    <Route path={pages.about.path} element={
                        <Suspense fallback={<div>{getLocalizedString(langId, 'loading')}</div>}>
                            <About lang={langId} />
                        </Suspense>
                    }/>
                </Routes>
                <footer id="credits">
                    {getLocalizedString(langId, 'footer')}
                </footer>
            </div>
        );
    }
}

const IndexWrapper = () => {
    const { lang } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const relativePath = '/' + location.pathname.split('/').slice(2).join('/');
    const supported = ['en', 'fr', 'de', 'ja'];
    const language = supported.includes(lang) ? lang : 'en';

    useEffect(() => {
        Cookies.set('langName', language, { expires: 30, path: '/' });
    }, [language]);

    if (lang !== language) {
        return <Navigate to={`/${language}/`} replace />;
    }

    function changeLanguage(event) {
        const next = event.target.closest('li')?.getAttribute('value');
        if (supported.includes(next) && next !== lang) {
            navigate(`/${next}${relativePath}${location.search}${location.hash}`, { replace: true });
        }
    }

    return <Index lang={language} location={relativePath} changeLanguage={changeLanguage} />;
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <BrowserRouter>
        <Routes>
            <Route path="/:lang?/*" element={<IndexWrapper />} />
        </Routes>
    </BrowserRouter>
);

