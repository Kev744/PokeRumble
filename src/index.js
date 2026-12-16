import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import logo from "./data/LogoPokemon.png";
import japanFlag from "./language_image/jp.svg";
import Pokedex from "./Pokedex";
import GenerationProgress from "./GenerationProgress";
import {getLocalizedString} from "./utils/TranslationData"
import {Link, Routes, Route, BrowserRouter, useLocation, useParams, Navigate} from "react-router-dom";
import Cookies from "js-cookie"
import {Helmet} from "react-helmet";
const About = lazy(() => import("./about"));
const MissionDay = lazy(() => import("./MissionDay"));

class Index extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            langId : 'en',
            isOpenedMenu: false,
        };
    }

    changeLanguage = (e) => {
        const clickedElement = e.target.closest("li");
        if (clickedElement) {
            const lang = clickedElement.getAttribute("value");
            Cookies.set("langId", lang, { expires: 30 });
            this.setState({
                langId: lang,
            });
            this.props.setLangActive(true);
        }
    };

    toggleMenu = () => {
        this.setState((prevState) => ({
            isOpenedMenu: !prevState.isOpenedMenu,
        }));
    };

    componentDidMount() {
        const langId = this.props.lang || this.state.langId || Cookies.get('langId');

        Cookies.set("langName", langId, { expires: 30 });

        this.setState({
            langId
        });

    }

    render() {
        const { langId, isOpenedMenu } = this.state;
        const { langActive, location } = this.props;
        const routes = ['/', '/pokedex', '/pokedex-by-generation', '/leaderboard', '/daily-mission', '/about'];

        const navTemplates = routes.map((route, index) =>

            <Link key={route} to={`/${langId}${route}`}>
                {getLocalizedString(langId, 'routesDescription')[index]}
            </Link>
        )


        const navigationBar = (
            <nav id="nav">
                <Link to="/">
                    <img src={logo ?? null} className="App-logo" alt="logo" />
                </Link>
                {navTemplates}
                <div className="containerLang">
                    <ul className="langPanel" onClick={this.changeLanguage}>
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
                            <img src={japanFlag} alt="日本語" title="日本語" />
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
                        Menu{" "}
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
                {langActive && (
                    <Navigate
                        to={`/${langId}${location}`}
                        replace
                        state={{ langActive: false }}
                    />
                )}
                <Helmet>
                    <html lang={langId}/>
                </Helmet>
                <Routes>
                    <Route
                        path="/:stats?"
                        element={<App lang={langId} />}
                    />

                    <Route
                        path="/pokedex"
                        element={<Pokedex lang={langId} />}
                    />
                    <Route
                        path="/pokedex-by-generation"
                        element={<GenerationProgress lang={langId} />}
                    />

                    <Route
                        path="/daily-mission/:id?" element={
                        <Suspense fallback={<div>Waiting the server response for daily mission page</div>}>
                            <MissionDay lang={langId} />
                        </Suspense>}
                    />
                    <Route path="/about" element={
                        <Suspense fallback={<div>Waiting the server response for about page</div>}>
                            <About lang={langId === 'ja' ? 'en' : langId} />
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
    const [langActive, setLangActive] = useState(false);
    const location = useLocation();
    const { lang } = useParams();
    const relativePath = location.pathname.split('/').slice(2).join('/');


    useEffect(() => {
        if (location.state?.langActive === false) {
            setLangActive(false);
        }
    }, [location.state]);

    return <Index lang={lang} location={`/${relativePath}`} langActive={langActive} setLangActive={setLangActive} />;
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <BrowserRouter>
        <Routes>
            <Route path="/:lang?/*" element={<IndexWrapper />} />
        </Routes>
    </BrowserRouter>
);

