<?php

use Bramus\Router\Router;

$path = rtrim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');

if (strpos($path, '/server/') === 0) {
    require __DIR__ . '/server/vendor/autoload.php';
    $router = new Router();

    $router->mount('/server', function() use ($router) {
        $router->get('/daily-mission(/\d+)?', function ($id) {
            $day = $id;
            include './server/missionDay.php';
        });

        $router->get('/countClicks/(\w+)', function ($mode) {
            $mode = strtolower($mode);
            include './server/countClicks.php';
        });
    });

    $router->run();
    return;
}

if (!in_array($_SERVER['REQUEST_METHOD'], ['GET', 'HEAD'], true)) {
    http_response_code(405);
    header('Allow: GET, HEAD');
    return;
}

$languages = ['en', 'fr', 'de', 'ja'];
if ($path === '' || $path === '/index.html' || $path === '/index.php') {
    $lang = $_COOKIE['langName'] ?? '';
    if (!in_array($lang, $languages, true)) {
        $lang = function_exists('locale_accept_from_http')
            ? locale_get_primary_language(locale_accept_from_http($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? 'en') ?: 'en')
            : 'en';
    }
    header('Location: /' . (in_array($lang, $languages, true) ? $lang : 'en'));
    return;
}

if (!is_file(__DIR__ . '/pages.json') || !is_file(__DIR__ . '/index.html')) {
    http_response_code(503);
    exit('The site build is incomplete.');
}

$pages = json_decode(file_get_contents(__DIR__ . '/pages.json'), true, 512, JSON_THROW_ON_ERROR);
[$lang, $slug] = array_pad(explode('/', substr($path, 1), 2), 2, '');
if (!in_array($lang, $languages, true)) {
    header('Location: /');
    return;
}

$routes = [];
foreach ($pages as $id => $page) {
    if (isset($page['path']) && ($page['enabled'] ?? true)) {
        $routes[$page['path']] = $id;
    }
}

$route = '/' . $slug;
// All daily mission IDs share the same page metadata.
if (preg_match('~^(.+)/[0-9]+$~', $route, $match) && $match[1] === $pages['dailyMission']['path']) {
    $route = $match[1];
}

$key = ctype_digit($slug) && isset($routes['/']) ? 'stats' : ($routes[$route] ?? null);
if ($key === null) {
    // The first enabled page also serves as the fallback when the name game is disabled.
    header('Location: /' . $lang . array_key_first($routes));
    return;
}

$pokemon_length = count(json_decode(file_get_contents(__DIR__ . '/pokemon.json'), true));
$metadata = $pages[$key][$lang] ?? $pages[$key]['en'];
$title = str_replace('{pokemonNbUser}', $slug, $metadata['title']);
$title = str_replace('{pokemonCount}', $pokemon_length, $metadata['title']);
$url = 'https://www.pokerumble.com/' . $lang . rtrim($route, '/');

header('Content-Type: text/html; charset=UTF-8');
echo strtr(file_get_contents(__DIR__ . '/index.html'), [
    '__PAGE_LANG__' => $lang,
    '__PAGE_TITLE__' => htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
    '__PAGE_DESCRIPTION__' => htmlspecialchars($metadata['description'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
    '__PAGE_URL__' => htmlspecialchars($url, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
]);
