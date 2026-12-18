<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if (!isset($mode) || !in_array($mode, ['nm', 'md', 'ty', 'ge'], true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Unknown game']);
    return;
}

$agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($agent === '' || preg_match('~bot|crawl|spider~i', $agent)) {
    http_response_code(204);
    return;
}

// Count returning browsers per game without keeping an IP address list.
$date = gmdate('Y-m-d');
$cookie = 'quiz_visit_' . $mode;
$firstVisit = ($_COOKIE[$cookie] ?? '') !== $date;
$file = fopen(__DIR__ . '/countClicks.json', 'c+');
if (!$file || !flock($file, LOCK_EX)) {
    http_response_code(503);
    echo json_encode(['error' => 'Counter unavailable']);
    return;
}

try {
    $raw = stream_get_contents($file);
    $counts = $raw === '' ? [] : json_decode($raw, true);
    if (!is_array($counts)) {
        http_response_code(503);
        echo json_encode(['error' => 'Invalid counter data']);
        return;
    }

    $entry = $counts[$date] ?? [];
    if (!is_array($entry)) {
        $entry = ['total' => (int) $entry];
    }
    $entry['total'] = (int) ($entry['total'] ?? 0) + 1;
    $entry[$mode] = [
        'total' => (int) ($entry[$mode]['total'] ?? 0) + 1,
        'new' => (int) ($entry[$mode]['new'] ?? 0) + (int) $firstVisit
    ];
    $counts[$date] = $entry;
    $json = json_encode($counts, JSON_THROW_ON_ERROR);
    rewind($file);
    if (fwrite($file, $json) !== strlen($json) || !ftruncate($file, strlen($json))) {
        http_response_code(503);
        echo json_encode(['error' => 'Counter write failed']);
        return;
    }
    fflush($file);
} finally {
    flock($file, LOCK_UN);
    fclose($file);
}

if ($firstVisit) {
    setcookie($cookie, $date, [
        'expires' => strtotime('tomorrow UTC'),
        'path' => '/server/countClicks/',
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
}
echo json_encode(['total' => $entry[$mode]['total']]);


