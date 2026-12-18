<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$path = __DIR__ . '/dataHistory.json';
$history = is_file($path) ? json_decode(file_get_contents($path), true) : [];
if (!is_array($history) || !$history) {
    http_response_code(503);
    echo json_encode(['error' => 'No missions available']);
    return;
}

// Prefer the day in the path, including day zero, over legacy query links.
$routeDay = ltrim((string) ($day ?? ''), '/');
$requested = $routeDay !== '' ? $routeDay : ($_GET['id_day'] ?? $_GET['day'] ?? count($history) - 1);
$index = filter_var($requested, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]);
if ($index === false || !isset($history[$index])) {
    http_response_code(404);
    echo json_encode(['error' => 'Invalid day ID']);
    return;
}

echo json_encode(['day' => $index, 'message' => $history[$index]]);
