<?php

declare(strict_types=1);

function searchResponse(int $status, string $body): void
{
    http_response_code($status);
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'HEAD') {
        echo $body;
    }
    exit;
}

function searchWords(string $text): array
{
    $text = strtr($text, ['Ä' => 'a', 'Ö' => 'o', 'Ü' => 'u', 'ä' => 'a', 'ö' => 'o', 'ü' => 'u', 'ß' => 'ss', 'ẞ' => 'ss']);
    preg_match_all('/[\p{L}\p{N}]+/u', strtolower($text), $matches);
    return $matches[0] ?? [];
}

function searchMarkdownText(string $text): string
{
    return strtr($text, [
        '\\' => '&#92;', '<' => '&lt;', '>' => '&gt;', '&' => '&amp;', '[' => '&#91;', ']' => '&#93;',
        '*' => '&#42;', '_' => '&#95;', '`' => '&#96;', '#' => '&#35;', '!' => '&#33;', '"' => '&quot;',
    ]);
}

header('Content-Type: text/markdown; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: no-store');

if (!in_array($_SERVER['REQUEST_METHOD'] ?? '', ['GET', 'HEAD'], true)) {
    header('Allow: GET, HEAD');
    searchResponse(405, "# Method not allowed\n\nSend a GET request with a q parameter.\n");
}

$query = $_GET['q'] ?? null;
if (!is_string($query) || strlen($query) > 400 || !preg_match('//u', $query)) {
    searchResponse(400, "# Invalid search query\n\nSend a UTF-8 q value of at most 400 bytes.\n");
}
$query = trim(preg_replace('/[\p{C}\s]+/u', ' ', $query));
$words = array_unique(searchWords($query));
if (!$words) {
    searchResponse(400, "# Invalid search query\n\nEnter a word or question in q.\n");
}

$stopWords = explode(' ', 'a an and are can do for how i in is it me of on or the to we what where which who with you das der die ein eine fur ich im in ist mit oder sind und von was welche wer wie wo zu');
$terms = array_values(array_diff($words, $stopWords)) ?: $words;
$indexFile = __DIR__ . '/search-index.json';
$indexJson = @file_get_contents($indexFile);
$index = $indexJson === false ? null : json_decode($indexJson, true);
if (!is_array($index) || !$index) {
    header('Retry-After: 300');
    searchResponse(503, "# Search is temporarily unavailable\n");
}

$results = [];
foreach ($index as $entry) {
    $titleWords = searchWords($entry['title']);
    $pageWords = searchWords($entry['page']);
    $textWords = searchWords($entry['text']);
    $score = 0;
    foreach ($terms as $term) {
        $score += in_array($term, $titleWords, true) ? 5 : 0;
        $score += in_array($term, $pageWords, true) ? 3 : 0;
        $score += in_array($term, $textWords, true) ? 2 : 0;
    }
    if ($score > 0) {
        $results[] = $entry + ['score' => $score];
    }
}
usort($results, static fn(array $first, array $second): int => $second['score'] <=> $first['score']);

$body = '# Search results for: "' . searchMarkdownText($query) . "\"\n\n";
if (!$results) {
    searchResponse(200, $body . "No matching public content was found.\n");
}
foreach (array_slice($results, 0, 8) as $result) {
    $body .= '## ' . searchMarkdownText($result['title']) . "\n\n"
        . '[' . searchMarkdownText($result['page']) . '](<' . $result['url'] . '>) · '
        . strtoupper($result['locale']) . "\n\n"
        . searchMarkdownText($result['text']) . "\n\n";
}
searchResponse(200, $body);
