import React, { useEffect } from 'react';

const about = {
    en: {
        title: "About me",
        welcome: "Hi! I hope you’re enjoying the Pokémon quiz. I created this site and have been a Pokémon fan since childhood.",
        memories: "I grew up playing Pokémon on the Nintendo DS, collecting cards and spending hours on Pokémon GO, Pokémon UNITE and Pokémon Trading Card Game Pocket.",
        purpose: "I wanted a place where fans could challenge each other and share what they know. The site will stay ad-free.",
        features: "This second version runs more smoothly. You can play in Pokédex order, turn name suggestions on or off, or practise a single generation.",
        feedback: "Found a bug or have an idea? I’d love to hear from you.",
        contact: "Contact Me",
        message: "Message me on X",
        support: "Support me on Ko-fi",
        policy: "Data policy",
        privacy: "The site collects usage data to measure traffic and keeps your quiz progress in your browser."
    },
    fr: {
        title: "À propos de moi",
        welcome: "Bonjour ! J’espère que tu apprécies ce quiz Pokémon. J’ai créé ce site par passion pour les Pokémon, qui m’accompagnent depuis mon enfance.",
        memories: "J’ai de nombreux souvenirs des jeux Pokémon sur Nintendo DS. J’ai collectionné des cartes et passé des heures sur Pokémon GO, Pokémon UNITE et le Jeu de Cartes à Collectionner Pokémon Pocket.",
        purpose: "Je voulais réunir les fans pour qu’ils puissent se défier et partager leurs connaissances. Le site restera sans publicité.",
        features: "Cette deuxième version est plus fluide. Tu peux jouer dans l’ordre du Pokédex, activer ou désactiver les suggestions de noms et t’entraîner sur une génération précise.",
        feedback: "Tu as une idée ou tu as repéré un bug ? J’ai hâte de te lire !",
        contact: "Contactez-moi",
        message: "M’écrire sur X",
        support: "Me soutenir sur Ko-fi",
        policy: "Politique de confidentialité",
        privacy: "Le site collecte des données d’utilisation pour mesurer sa fréquentation. Ta progression est enregistrée dans ton navigateur."
    },
    de: {
        title: "Über mich",
        welcome: "Hallo! Ich hoffe, dir macht das Pokémon-Quiz Spaß. Ich habe diese Seite erstellt und bin seit meiner Kindheit Pokémon-Fan.",
        memories: "Ich erinnere mich gern an die Pokémon-Spiele auf dem Nintendo DS. Ich habe Karten gesammelt und viele Stunden mit Pokémon GO, Pokémon UNITE und Pokémon-Sammelkartenspiel-Pocket verbracht.",
        purpose: "Hier können Fans ihr Wissen teilen und sich gegenseitig herausfordern. Die Seite bleibt werbefrei.",
        features: "Die zweite Version läuft flüssiger. Du kannst in Pokédex-Reihenfolge spielen, Namensvorschläge ein- oder ausschalten und gezielt eine Generation üben.",
        feedback: "Hast du eine Idee oder einen Fehler entdeckt? Ich freue mich auf deine Nachricht!",
        contact: "Schreib mir",
        message: "Nachricht auf X senden",
        support: "Auf Ko-fi unterstützen",
        policy: "Datenschutz",
        privacy: "Die Seite erfasst Nutzungsdaten für die Besuchsstatistik. Dein Spielfortschritt wird in deinem Browser gespeichert."
    },
    ja: {
        title: "このサイトについて",
        welcome: "こんにちは！ポケモンクイズを楽しんでいただけているとうれしいです。このサイトを作った私は、子どもの頃からポケモンが大好きです。",
        memories: "ニンテンドーDSで遊んだポケモンの思い出がたくさんあります。カードを集めたり、『Pokémon GO』『Pokémon UNITE』『Pokémon Trading Card Game Pocket』に夢中になったりしてきました。",
        purpose: "ファン同士で知識を共有し、クイズに挑戦できる場所を作りたいと思いました。これからも広告は掲載しません。",
        features: "より快適に遊べる第2版では、全国図鑑の順番で挑戦したり、名前の候補の表示を切り替えたり、特定の世代だけを練習したりできます。",
        feedback: "ご意見や不具合のご報告をお待ちしています。",
        contact: "お問い合わせ",
        message: "Xでメッセージを送る",
        support: "Ko-fiで応援する",
        policy: "プライバシーについて",
        privacy: "アクセス状況の分析のために利用データを収集しています。クイズの進行状況はお使いのブラウザに保存されます。"
    }
};

export default function About({ lang }) {
    const text = about[lang] ?? about.en;
    useEffect(() => {
        const script = document.createElement('script');
        script.src = "https://platform.twitter.com/widgets.js";
        script.async = true;
        document.body.appendChild(script);
        return () => script.remove();
    }, [lang]);

    return (
        <div className="informations">
            <div className="about">
                <h2>{text.title}</h2>
                <p>{text.welcome}</p>
                <p>{text.memories}</p>
                <p>{text.purpose}</p>
                <strong>{text.features}</strong>
                <p>{text.feedback}</p>
                <p><button type="button" style={{padding: '10px', borderRadius: '15px', background: 'turquoise'}}
                           onClick={() => window.location.href = 'mailto:kavinesteves@gmail.com'}>{text.contact}</button></p>
                <a href="https://twitter.com/messages/compose?recipient_id=2469732720"
                   className="twitter-dm-button" data-lang={lang}>{text.message}</a>
                <p>
                    <a id="donation" href="https://ko-fi.com/Y8Y219BE1W" target="_blank" rel="noreferrer">
                        <img height="36" src="https://storage.ko-fi.com/cdn/kofi2.png?v=6" alt={text.support} />
                    </a>
                </p>
            </div>
            <div className="dataPolicy" style={{borderTop: '1px solid darkgrey'}}>
                <h2>{text.policy}</h2>
                <p>{text.privacy}</p>
            </div>
        </div>
    );
}
