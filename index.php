<?php

require "vendor/autoload.php";

use Translations\TranslationData;
use Translations\TranslationLang;
use Translations\ArrayTranslationData;

$pokemonLength = 1025;

$lang = $_GET["lang"];

$pokemonNbUser = $_GET['stats'];

$datas = new ArrayTranslationData([
    new TranslationData('titleHead', [
        new TranslationLang("en", "I scored $pokemonNbUser in today’s Daily Mission! Think you can beat my score? Click on me!"),
        new TranslationLang("fr", "J'ai obtenu un score de $pokemonNbUser dans la mission du jour ! Pensez-vous pouvoir faire mieux ? Cliquez sur moi!"),
        new TranslationLang("de", "Ich habe $pokemonNbUser Punkte in der heutigen Tagesmission erzielt! Denkst du, du kannst meinen Score schlagen? Probier es jetzt aus!")
    ]),
    new TranslationData('descHead', [
        new TranslationLang("en", 'A Pokémon quiz website where you guess Pokémon names from images, with additional features inspired by the Pokémon world.'),
        new TranslationLang("fr", "Un site de quiz sur les Pokémon où vous devriez deviner le nom du Pokémon à partir d'une image, avec en plus d'autres mini-jeux."),
        new TranslationLang("de", "Eine Pokémon-Quiz-Website, auf der du Pokémon-Namen anhand von Bildern errätst, mit zusätzlichen Funktionen aus der Welt der Pokémon.")
    ])
]);

$titleLang = $datas->getByKey($lang, 'titleHead');
$descLang = $datas->getByKey($lang, 'descHead');

?>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="theme-color" content="#000000">
    <meta name="description" content="Test your Pokémon knowledge with our fan-made Pokémon quiz, available in English, French, and German! Guess Pokémon from images, challenge others in Record mode, and win exclusive prizes. Play now and prove you're a true Pokémon Master!">
    <link rel="favicon" href="./favicon.ico">
    <link rel="manifest" href="./icons/icons.json">
    <script async="" src="https://www.googletagmanager.com/gtag/js?id=G-WJEETMZT12"></script>
    <script>function gtag(){dataLayer.push(arguments)}window.dataLayer=window.dataLayer||[],gtag("js",new Date),gtag("config","G-WJEETMZT12")</script>
    <title>Pokémon Quiz By Image</title>
    <meta name="twitter:card" content="summary">
    <meta property="og:url" content="https://www.pokerumble.com/">
    <meta property="og:type" content="website">
    <meta property="og:image" content="https://www.pokerumble.com/static/media/FbLogo.png">
    <meta property="og:title" content="<?=$titleLang?>">
    <meta property="og:description" content="<?=$descLang?>">
    <script defer="defer" src="./static/js/main.96c87fad.js"></script>
    <link href="./static/css/main.fa37954e.css" rel="stylesheet">
</head>
