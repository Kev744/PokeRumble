<?php

function readMyFile($file) {
    return json_decode(file_get_contents($file), true) ?? [] ;
}

function writeMyFile($path, $data): void
{
    file_put_contents($path, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
}

$file = 'info_protocol';

$ip_arr = unserialize(file_get_contents($file));

$data = readMyFile(__DIR__. "/countClicks.json");

$date = date("Y-m-d");

if(!(empty($_SERVER['HTTP_USER_AGENT']) and preg_match('~(bot|crawl)~i', $_SERVER['HTTP_USER_AGENT']))) {

    $ip = $_SERVER['REMOTE_ADDR'];


    if (array_key_exists($date, $data) and array_key_exists('new', $data[$date])) {
        $data[$date] += 1;
    } else {
        $data[$date] = 1;
        $ip_arr = [];
        file_put_contents($file,serialize($ip_arr));
        $data[$date][$mode]['new'] = 0;
    }

    if(!array_key_exists($ip, $ip_arr)) {
        $data[$date][$mode]['new'] += 1;
    }

    writeMyFile(__DIR__."/countClicks.json", $data);

}

echo json_encode($data, JSON_PRETTY_PRINT);


