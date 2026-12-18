import React from 'react';
import { SocialIcon } from 'react-social-icons/component';
import 'react-social-icons/facebook';
import 'react-social-icons/x';
import 'react-social-icons/whatsapp';
import { getLocalizedString } from "./utils/TranslationData";
import pages from "./data/pages.json";

export default function ShareSocialMedia({ lang, nbPokemonUser, nbPokemon, generation, day }) {
    const daily = day != null;
    const key = daily ? "missionDayShareTitle" : generation ? "generationShare" : "appTitle";
    const text = getLocalizedString(lang, key, {
        found: nbPokemonUser, total: nbPokemon, number: generation
    });
    const path = daily ? `${pages.dailyMission.path}/${day}` : generation ? "/" : `/${nbPokemonUser}`;
    const url = `https://www.pokerumble.com/${lang}${path}`;

    return (
        <div className="social-media">
            <p><strong>{getLocalizedString(lang, "sharing")}</strong></p>
            <SocialIcon href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                        network="facebook" style={{margin: '10px'}} />
            <SocialIcon href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
                        network="x" style={{margin: '5px'}} />
            <SocialIcon href={`https://api.whatsapp.com/send?text=${encodeURIComponent(text + " " + url)}`}
                        network="whatsapp" style={{margin: '10px'}} />
        </div>
    );
}
