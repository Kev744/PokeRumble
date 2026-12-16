import React from "react";

const STRINGS = {
    en: {
        labelDisplayPokemon: {autocomplete : 'Show Pokémon name suggestions', random : 'Random Pokémon', order: 'Sorted by Pokédex order', gen: 'By generation'},
        displayPokemon: "Choose Pokémon display mode",
        remainingPokemon: "You still have {count} Pokémon to discover!",
        deleteProgression: "Are you sure you want to delete your progression?",
        deleteProgressionButton: "Delete your progression of {mode} mode",
        or: 'OR',
        footer: <>
            <p>
                <strong>Pokémon</strong> and all associated trademarks are © Nintendo, Creatures, Game Freak, and The Pokémon Company. This is an unofficial, fan-made Pokémon Quiz created for non-profit purposes and is not affiliated with or endorsed by these entities.
            </p>
            <p>
                If you encounter bugs, have suggestions for improvements, or wish to share feedback, please feel free to contact me via the "About" page by clicking on "Contact Me." There, you'll also find a button for making donations.
                Your support and input are greatly appreciated!
            </p>
        </>,
        sharing: "Share your progression",
        routesDescription : ['Play', 'My Pokédex', 'Progression', 'Leaderboard', 'Daily Mission', 'About'],
    },
    fr: {
        labelDisplayPokemon: {autocomplete: 'Afficher les suggestions des Pokémon', random : 'Pokémon au hasard', order: 'Trié par ordre du Pokédex', gen: 'Par génération'},
        displayPokemon: "Choisissez le mode d'affichage des Pokémon",
        remainingPokemon: "Il vous reste encore {count} Pokémon à découvrir !",
        deleteProgression: "Êtes-vous sûr de vouloir supprimer votre progression ?",
        deleteProgressionButton: "Supprimez votre progression du mode {mode}",
        or: 'OU',
        footer:
            <>
                <p>
                    <strong>Pokémon</strong> et toutes les marques associées sont © Nintendo, Creatures, Game Freak et The Pokémon Company. Ce site web est une création de fan, créé à des fins non lucratives, et n’est ni affilié ni approuvé par ces entités.
                </p>
                <p>
                    Si vous rencontrez des bugs, avez des suggestions d'améliorations ou souhaitez partager vos retours, n'hésitez pas à me contacter via la page "À propos" en cliquant sur "Contactez-moi." Vous y trouverez également un bouton pour effectuer des dons.
                    Votre soutien et vos retours sont grandement appréciés !
                </p>
            </>,
        sharing: "Partage ta progression",
        routesDescription: ['Jouez', 'Mon Pokédex', 'Progression', 'Top Classement', 'Mission Quotidienne', 'A propos'],
    },
    de: {
        labelDisplayPokemon: {autocomplete: 'Pokémon-Namensvorschläge anzeigen', random : 'Zufällig Pokémon', order: 'Sortiert nach Pokédex-Reihenfolge', gen: 'Nach Generation'},
        displayPokemon: 'Wählen Sie, wie die Pokémon angezeigt werden sollen',
        remainingPokemon: "Du hast noch {count} Pokémon zu entdecken!",
        deleteProgression: "Sind Sie sicher, dass Sie Ihren Fortschritt löschen möchten?",
        deleteProgressionButton: "Löschen Sie Ihren Fortschritt aus dem {mode}-Modus",
        or: 'ODER',
        footer: <>
            <p>
                <strong>Pokémon</strong> und alle damit verbundenen Marken sind © Nintendo, Creatures, Game Freak und The Pokémon Company. Diese Website ist ein Fanprojekt, das nicht kommerziellen Zwecken dient und weder mit diesen Unternehmen verbunden noch von ihnen genehmigt ist.
            </p>
            <p>
                Bei Fehlern, Verbesserungsvorschlägen oder Feedback können Sie mich gerne über die Seite "Über uns" kontaktieren, indem Sie auf "Kontaktieren Sie mich" klicken. Dort finden Sie auch eine Schaltfläche, um Spenden zu leisten.
                Ich freue mich über Ihre Unterstützung und Ihr Feedback!
            </p>
        </>,
        sharing: "Teilt den Fortschritt",
        routesDescription: ['Spiele', 'Mein Pokédex', 'Fortschritt', 'Rangliste', 'Tägliche Mission', 'Über'],
    },
};

export const getLocalizedString = (langParam, key, params = {}) => {

    let localizedString = STRINGS[langParam]?.[key] ?? STRINGS.en[key] ?? key;


    Object.keys(params).forEach(param => {
        localizedString = localizedString.replace(`{${param}}`, params[param]);
    });
    return localizedString;
};
