import React from "react";

const STRINGS = {
    en: {
        menu: "Menu",
        loading: "Loading…",
        back: "Back",
        pass: "Skip",
        submit: "Submit",
        inputName: "Enter the Pokémon’s name",
        noSuggestions: "No matching Pokémon",
        answer: "The answer was {name}.",
        chooseGeneration: "Choose a generation",
        nameComplete: "You found every Pokémon!",
        generationComplete: "Generation {number} complete!",
        resetAllGenerations: "This clears all generations.",
        emptyPokedex: "No Pokémon found yet.",
        generation: "Generation {number}",
        total: "Total",
        close: "Close",
        previousDay: "Previous",
        nextDay: "Next",
        missionError: "This mission is unavailable.",
        today: "Today’s mission",
        dailyResult: "You found {found} of {total} Pokémon.",
        appTitle: "I found {found} of {total} Pokémon! Can you beat my score?",
        generationShare: "I found {found} of {total} Pokémon from generation {number}!",
        missionDayShareTitle: "I found {found} of {total} Pokémon in the daily mission!",
        nameGame: "Guess the Name",
        progress: "Pokémon identified",
        deleteProgressionButton: "Delete progress",
        deleteProgression: "Delete your English progress in “{game}” and start over?",
        cancel: "Cancel",
        deleteAndReplay: "Delete and play again",
        choiceQuiz: {
            correct: "Correct!",
            incorrect: "Not quite!",
            next: "Next Pokémon"
        },
        typeQuiz: {
            prompt: "What’s its primary type?",
            complete: "All types mastered!"
        },
        generationQuiz: {
            prompt: "Which generation introduced this Pokémon?",
            complete: "All generations mastered!"
        },
        generationLabel: "Gen {number}",
        typeNames: {
            Normal: "Normal", Fire: "Fire", Water: "Water", Grass: "Grass", Electric: "Electric",
            Ice: "Ice", Fighting: "Fighting", Poison: "Poison", Ground: "Ground", Flying: "Flying",
            Psychic: "Psychic", Bug: "Bug", Rock: "Rock", Ghost: "Ghost",
            Dragon: "Dragon", Dark: "Dark", Steel: "Steel", Fairy: "Fairy"
        },
        imageLoading: "Loading image…",
        imageError: "Image unavailable",
        imageRetry: "Retry",
        labelDisplayPokemon: {autocomplete : 'Show Pokémon name suggestions', random : 'Random Pokémon', order: 'Sorted by Pokédex order', gen: 'By generation'},
        displayPokemon: "Choose Pokémon display mode",
        footer: <>
            <p>
                <strong>Pokémon</strong> and all associated trademarks are © Nintendo, Creatures, Game Freak, and The Pokémon Company. This is an unofficial, fan-made Pokémon Quiz created for non-profit purposes and is not affiliated with or endorsed by these entities.
            </p>
            <p>
                If you encounter bugs, have suggestions for improvements, or wish to share feedback, please feel free to contact me via the "About" page by clicking on "Contact Me." There, you'll also find a button for making donations.
                Your support and input are greatly appreciated!
            </p>
        </>,
        sharing: "Share your progress",
        routesDescription: ['Play', 'My Pokédex', 'Progress', 'Daily Mission', 'About'],
    },
    fr: {
        menu: "Menu",
        loading: "Chargement…",
        back: "Retour",
        pass: "Passer",
        submit: "Valider",
        inputName: "Saisis le nom du Pokémon",
        noSuggestions: "Aucun Pokémon trouvé",
        answer: "La réponse était {name}.",
        chooseGeneration: "Choisis une génération",
        nameComplete: "Tu as trouvé tous les Pokémon !",
        generationComplete: "Génération {number} terminée !",
        resetAllGenerations: "Toutes les générations seront effacées.",
        emptyPokedex: "Tu n’as pas encore trouvé de Pokémon.",
        generation: "Génération {number}",
        total: "Total",
        close: "Fermer",
        previousDay: "Précédent",
        nextDay: "Suivant",
        missionError: "Cette mission est indisponible.",
        today: "Mission du jour",
        dailyResult: "Tu as trouvé {found} Pokémon sur {total}.",
        appTitle: "J’ai trouvé {found} Pokémon sur {total} ! Peux-tu battre mon score ?",
        generationShare: "J’ai trouvé {found} Pokémon sur {total} de la génération {number} !",
        missionDayShareTitle: "J’ai trouvé {found} Pokémon sur {total} dans la mission du jour !",
        nameGame: "Devine le nom",
        progress: "Pokémon trouvés",
        deleteProgressionButton: "Effacer la progression",
        deleteProgression: "Effacer ta progression en français dans « {game} » et recommencer ?",
        cancel: "Annuler",
        deleteAndReplay: "Effacer et rejouer",
        choiceQuiz: {
            correct: "Bravo !",
            incorrect: "Raté !",
            next: "Pokémon suivant"
        },
        typeQuiz: {
            prompt: "Quel est son type principal ?",
            complete: "Tous les Pokémon trouvés !"
        },
        generationQuiz: {
            prompt: "Dans quelle génération ce Pokémon est-il apparu ?",
            complete: "Toutes les générations maîtrisées !"
        },
        generationLabel: "Gén. {number}",
        typeNames: {
            Normal: "Normal", Fire: "Feu", Water: "Eau", Grass: "Plante", Electric: "Électrik",
            Ice: "Glace", Fighting: "Combat", Poison: "Poison", Ground: "Sol", Flying: "Vol",
            Psychic: "Psy", Bug: "Insecte", Rock: "Roche", Ghost: "Spectre",
            Dragon: "Dragon", Dark: "Ténèbres", Steel: "Acier", Fairy: "Fée"
        },
        imageLoading: "Chargement…",
        imageError: "Image indisponible",
        imageRetry: "Réessayer",
        labelDisplayPokemon: {autocomplete: 'Suggérer des noms de Pokémon', random : 'Pokémon au hasard', order: 'Ordre du Pokédex', gen: 'Par génération'},
        displayPokemon: "Choisis le mode d’affichage des Pokémon",
        footer:
            <>
                <p>
                    <strong>Pokémon</strong> et toutes les marques associées sont © Nintendo, Creatures, Game Freak et The Pokémon Company. Ce site web est un projet de fan à but non lucratif, et n’est ni affilié ni approuvé par ces entités.
                </p>
                <p>
                    Si vous rencontrez des bugs, avez des suggestions d'améliorations ou souhaitez partager vos retours, n'hésitez pas à me contacter via la page « À propos » en cliquant sur « Contactez-moi ». Vous y trouverez également un bouton pour effectuer des dons.
                    Votre soutien et vos retours sont grandement appréciés !
                </p>
            </>,
        sharing: "Partage ta progression",
        routesDescription: ['Jouer', 'Mon Pokédex', 'Progression', 'Mission du jour', 'À propos'],
    },
    de: {
        menu: "Menü",
        loading: "Wird geladen…",
        back: "Zurück",
        pass: "Weiter",
        submit: "Senden",
        inputName: "Gib den Pokémon-Namen ein",
        noSuggestions: "Keine Treffer",
        answer: "Die Antwort war {name}.",
        chooseGeneration: "Wähle eine Generation",
        nameComplete: "Alle Pokémon gefunden!",
        generationComplete: "Generation {number} geschafft!",
        resetAllGenerations: "Das gilt für alle Generationen.",
        emptyPokedex: "Du hast noch keine Pokémon gefunden.",
        generation: "Generation {number}",
        total: "Gesamt",
        close: "Schließen",
        previousDay: "Zurück",
        nextDay: "Weiter",
        missionError: "Diese Mission ist nicht verfügbar.",
        today: "Heutige Mission",
        dailyResult: "Du hast {found} von {total} Pokémon gefunden.",
        appTitle: "Ich habe {found} von {total} Pokémon gefunden! Schaffst du mehr?",
        generationShare: "Ich habe {found} von {total} Pokémon aus Generation {number} gefunden!",
        missionDayShareTitle: "In der Tagesmission habe ich {found} von {total} Pokémon gefunden!",
        nameGame: "Namen erraten",
        progress: "Erkannte Pokémon",
        deleteProgressionButton: "Fortschritt löschen",
        deleteProgression: "Deinen Fortschritt in „{game}“ auf Deutsch löschen und neu starten?",
        cancel: "Abbrechen",
        deleteAndReplay: "Löschen und neu starten",
        choiceQuiz: {
            correct: "Richtig!",
            incorrect: "Leider falsch!",
            next: "Nächstes Pokémon"
        },
        typeQuiz: {
            prompt: "Was ist sein erster Typ?",
            complete: "Alle Pokémon erkannt!"
        },
        generationQuiz: {
            prompt: "Aus welcher Generation stammt dieses Pokémon?",
            complete: "Alle Generationen gemeistert!"
        },
        generationLabel: "Gen. {number}",
        typeNames: {
            Normal: "Normal", Fire: "Feuer", Water: "Wasser", Grass: "Pflanze", Electric: "Elektro",
            Ice: "Eis", Fighting: "Kampf", Poison: "Gift", Ground: "Boden", Flying: "Flug",
            Psychic: "Psycho", Bug: "Käfer", Rock: "Gestein", Ghost: "Geist",
            Dragon: "Drache", Dark: "Unlicht", Steel: "Stahl", Fairy: "Fee"
        },
        imageLoading: "Bild lädt…",
        imageError: "Bild nicht verfügbar",
        imageRetry: "Neu laden",
        labelDisplayPokemon: {autocomplete: 'Pokémon-Namensvorschläge anzeigen', random : 'Zufälliges Pokémon', order: 'Sortiert nach Pokédex-Reihenfolge', gen: 'Nach Generation'},
        displayPokemon: 'Wähle die Reihenfolge der Pokémon',
        footer: <>
            <p>
                <strong>Pokémon</strong> und alle damit verbundenen Marken sind © Nintendo, Creatures, Game Freak und The Pokémon Company. Diese Website ist ein Fanprojekt, das nicht kommerziellen Zwecken dient und weder mit diesen Unternehmen verbunden noch von ihnen genehmigt ist.
            </p>
            <p>
                Bei Fehlern, Verbesserungsvorschlägen oder Feedback kannst du mich über die Seite „Über mich“ kontaktieren, indem du auf „Schreib mir“ klickst. Dort kannst du mich auch mit einer Spende unterstützen.
                Ich freue mich über deine Unterstützung und dein Feedback!
            </p>
        </>,
        sharing: "Teile deinen Fortschritt",
        routesDescription: ['Spiele', 'Mein Pokédex', 'Fortschritt', 'Tägliche Mission', 'Über mich'],
    },
    ja: {
        menu: "メニュー",
        loading: "読み込み中…",
        back: "戻る",
        pass: "パス",
        submit: "回答する",
        inputName: "ポケモンの名前を入力",
        noSuggestions: "該当するポケモンはいません",
        answer: "正解は{name}でした。",
        chooseGeneration: "世代を選ぶ",
        nameComplete: "全ポケモン発見！",
        generationComplete: "第{number}世代クリア！",
        resetAllGenerations: "すべての世代の記録が削除されます。",
        emptyPokedex: "まだポケモンを見つけていません。",
        generation: "第{number}世代",
        total: "合計",
        close: "閉じる",
        previousDay: "前の日",
        nextDay: "次の日",
        missionError: "このミッションは利用できません。",
        today: "今日のミッション",
        dailyResult: "{total}匹中{found}匹正解！",
        appTitle: "{total}匹中{found}匹のポケモンを見つけたよ！この記録を超えられるかな？",
        generationShare: "第{number}世代のポケモンを{total}匹中{found}匹見つけたよ！",
        missionDayShareTitle: "デイリーミッションで{total}匹中{found}匹正解したよ！",
        nameGame: "名前を当てる",
        progress: "正解したポケモン",
        deleteProgressionButton: "進行状況を削除",
        deleteProgression: "「{game}」の日本語版の進行状況を削除して、最初からやり直しますか？",
        cancel: "キャンセル",
        deleteAndReplay: "削除してもう一度遊ぶ",
        choiceQuiz: {
            correct: "正解！",
            incorrect: "ざんねん！",
            next: "次のポケモン"
        },
        typeQuiz: {
            prompt: "最初のタイプはどれ？",
            complete: "全問正解！"
        },
        generationQuiz: {
            prompt: "このポケモンが初登場したのは第何世代？",
            complete: "全世代クリア！"
        },
        generationLabel: "第{number}世代",
        typeNames: {
            Normal: "ノーマル", Fire: "ほのお", Water: "みず", Grass: "くさ", Electric: "でんき",
            Ice: "こおり", Fighting: "かくとう", Poison: "どく", Ground: "じめん", Flying: "ひこう",
            Psychic: "エスパー", Bug: "むし", Rock: "いわ", Ghost: "ゴースト",
            Dragon: "ドラゴン", Dark: "あく", Steel: "はがね", Fairy: "フェアリー"
        },
        imageLoading: "読み込み中…",
        imageError: "画像を読み込めません",
        imageRetry: "再試行",
        labelDisplayPokemon: {
            autocomplete: 'ポケモンの名前の候補を表示',
            random: 'ランダム',
            order: '全国図鑑の順番',
            gen: '世代別',
        },
        displayPokemon: '出題方法を選んでください',
        footer: <>
            <p>
                <strong>ポケモン</strong>および関連する商標に関する権利は、任天堂、クリーチャーズ、ゲームフリーク、株式会社ポケモンに帰属します。このクイズはファンが非営利目的で制作した非公式のものであり、各社との提携関係はなく、各社の公認も受けていません。
            </p>
            <p>
                不具合のご報告や改善のご提案、ご感想は、「このサイトについて」ページの「お問い合わせ」ボタンからお寄せください。同じページから寄付もできます。皆さまのご支援とご意見に感謝いたします。
            </p>
        </>,
        sharing: '進行状況をシェア',
        routesDescription: ['遊ぶ', 'マイ図鑑', '進行状況', 'デイリーミッション', 'このサイトについて'],
    },
};

export const getLocalizedString = (langParam, key, params = {}) => {

    const strings = STRINGS[langParam] ?? STRINGS.en;
    let localizedString = strings[key] ?? STRINGS.en[key] ?? key;

    Object.entries(params).forEach(([param, value]) => {
        localizedString = localizedString.replace(`{${param}}`, value);
    });
    return localizedString;
};
