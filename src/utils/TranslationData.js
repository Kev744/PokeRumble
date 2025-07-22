import React from "react";

export const STRINGS = {
    en: {
        infoRecord:  <strong> New Challenge! Guess as many Pokémon as you can in 3 minutes
            – only the top scorer in leaderboards wins cash prizes! Tap below to play!</strong>,
        dialogReward: <ul>
            <li><strong>🕹️ The goal of the game:</strong> Win a prize by finding the most Pokémon in 3 minutes flat.</li>
            <li>🔥 How to start : Register and click on <strong>Start Timer</strong>. The timer will start.</li>
            <li><strong>📅 Monthly Challenge:</strong> Second winner announced on <strong>August 15, 2025</strong> </li>
        </ul>,
        labelDisplayPokemon: {random : 'Random Pokémon', order: 'Sorted by Pokédex order'},
        displayPokemon: "Choose Pokémon display mode",
        remainingPokemon: "You still have {count} Pokémon to discover!",
        foundAll: "You have found all possible Pokémon! Reset your progression to retry.",
        switchModeButton: "Switch to {mode} Mode",
        sec: "seconds",
        start: 'Start timer',
        emailPlaceholder: "Write your email",
        nicknamePlaceholder: "Write your nickname",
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
        prizeWinner: <> Congratulations to <b>Hanfibien</b> for winning the game's first prize worth €45 by finding 348 Pokémon </>,
        dialog : {warning: "Your previous session wasn't finished. Do you want to continue and keep the below data?",
            info: {time : "Remaining Time", count: "Pokémon found"},
            next: "Continue",
            rst: "Reset",
            back: "Back to Normal Mode",
            cls : "Close"}
    },
    fr: {
        infoRecord:  <strong> [NEW!] Gagne des prix exclusifs dans le mode Record !</strong>,
        dialogReward: <ul>
            <li><strong>🕹️ Le but du jeu :</strong>Gagne un prix en trouvant le plus de Pokémon en 3 minutes chrono </li>
            <li>🔥 Pour commencer : Enregistre-toi ci-dessous et clique sur <strong>Start Timer</strong> le chrono sera lancé </li>
            <li><strong>📅 Défi Mensuel :</strong> Second gagnant annoncé le <strong>15 Août 2025</strong> </li>
        </ul>,
        labelDisplayPokemon: {random : 'Pokémon au hasard', order: 'Trié par ordre du Pokédex'},
        displayPokemon: "Choisissez le mode d'affichage des Pokémon",
        remainingPokemon: "Il vous reste encore {count} Pokémon à découvrir !",
        foundAll: "Vous avez trouvé tous les Pokémon possibles ! Réinitialisez votre progression pour réessayer.",
        switchModeButton: "Basculez vers le mode {mode}",
        sec: "secondes",
        start: 'Lancer le chrono',
        emailPlaceholder: "Écrivez votre email",
        nicknamePlaceholder: "Écrivez votre pseudo",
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
        prizeWinner: <> Bravo à <b> Hanfibien </b> pour avoir gagné le premier prix du jeu d'une valeur de 45€ en ayant trouvé 348 Pokémon</>,
        dialog : {warning: "Ta session précédente n'est pas terminée. Souhaites-tu continuer et garder les données ci-dessous?",
            info: {time: "Temps Restant", count: "Pokémon trouvé(s)"},
            next: "Continuez",
            rst: "Remettre à zéro",
            back: "Retour vers le mode Normal",
            cls : "Fermez"}

    },
    de: {
        infoRecord: <strong>[NEW!] Gewinne exklusive Preise im Record-Modus !</strong>,
        dialogReward:
            <ul>
                <li><strong>🕹️ Ziel des Spiels:</strong> Gewinne einen Preis, indem du in 3 Minuten die meisten Pokémon findest.</li>
                <li>🔥 So geht's: Registriere dich und klicke auf <strong>Timer starten</strong>. Der Timer startet.</li>
                <li><strong>📅 Monatliche Herausforderung:</strong> Bekanntgabe des zweiten Gewinners am <strong>15. August 2025</strong> </li>
            </ul>,
        labelDisplayPokemon: {random : 'Zufällig Pokémon', order: 'Sortiert nach Pokédex-Reihenfolge'},
        displayPokemon: 'Wählen Sie, wie die Pokémon angezeigt werden sollen',
        remainingPokemon: "Du hast noch {count} Pokémon zu entdecken!",
        foundAll: "Du hast alle möglichen Pokémon gefunden! Setze deinen Fortschritt zurück, um es erneut zu versuchen.",
        switchModeButton: "In den {mode}-Modus wechseln",
        sec: "sekunden",
        start: 'Timer starten',
        emailPlaceholder: "Schreibe deine E-Mail",
        nicknamePlaceholder: "Schreibe deinen Spitznamen",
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
        prizeWinner: <> Herzlichen Glückwunsch an <b>Hanfibien</b> zum Gewinn des ersten Preises des Spiels im Wert von 45 € durch das Finden von 348 Pokémon </>,
        dialog : {warning: "Ihre vorherige Sitzung wurde nicht beendet. Möchten Sie fortfahren und die folgenden Daten behalten?",
            info: {time : "Veirbleibende Zeit", count: "Pokémon gefunden"},
            next: "Weiter",
            rst: "Zurücksetzen",
            back: "Zurück zum Normalmodus",
            cls: "Schließen"}
    },
};

STRINGS['en']['prizeCondition'] = <> To have your name displayed on the leaderboards, access the game from the '{STRINGS.en.routesDescription[0]}' tab then on the '{STRINGS.en.switchModeButton.replace('{mode}', 'Record')} button </>
STRINGS['fr']['prizeCondition'] = <> Pour avoir ton nom affiché sur le top classement, accède au jeu depuis l'onglet '{STRINGS.fr.routesDescription[0]}' puis sur le bouton '{STRINGS.fr.switchModeButton.replace('{mode}', 'Record')}'</>
STRINGS['de']['prizeCondition'] = <> Um Ihren Namen in den Bestenlisten anzuzeigen, rufen Sie das Spiel über die Registerkarte „{STRINGS.de.routesDescription[0]}“ auf und klicken Sie dann auf die Schaltfläche „{STRINGS.de.switchModeButton.replace('{mode}', 'Record')}“. </>

export const getLocalizedString = (langParam, key, params = {}) => {
    const langKey = langParam === 0 ? "fr" : langParam === 1 ? "en" : "de";

    let localizedString = STRINGS[langKey][key] || key;


    Object.keys(params).forEach(param => {
        localizedString = localizedString.replace(`{${param}}`, params[param]);
    });
    return localizedString;
};