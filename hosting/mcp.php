<?php

declare(strict_types=1);

const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const MAX_REQUEST_BYTES = 8192;
const STUDIO_TOOL = [
    'name' => 'read_abuja_studio',
    'description' => 'Read Abuja’s public services, projects, FAQs and contact options in German or English.',
    'inputSchema' => [
        'type' => 'object',
        'properties' => ['language' => ['type' => 'string', 'enum' => ['de', 'en']]],
        'additionalProperties' => false,
    ],
    'annotations' => ['readOnlyHint' => true],
];

function sendResponse(int $status, ?array $body = null): void
{
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json');
        echo json_encode(['jsonrpc' => '2.0'] + $body, JSON_UNESCAPED_UNICODE);
    }
    exit;
}

function sendError(int $status, $id, int $code, string $message): void
{
    sendResponse($status, ['id' => $id, 'error' => ['code' => $code, 'message' => $message]]);
}

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://abuja.ch') {
    sendError(403, null, -32600, 'Origin is not allowed');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    sendResponse(405);
}
$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0]));
if ($contentType !== 'application/json') {
    sendError(415, null, -32600, 'Send application/json');
}

$body = file_get_contents('php://input', false, null, 0, MAX_REQUEST_BYTES + 1);
if ($body === false || strlen($body) > MAX_REQUEST_BYTES) {
    sendError(413, null, -32600, 'Request is too large');
}
try {
    $request = json_decode($body, false, 32, JSON_THROW_ON_ERROR);
} catch (JsonException $error) {
    sendError(400, null, -32700, 'Invalid JSON');
}

if (!$request instanceof stdClass || ($request->jsonrpc ?? null) !== '2.0') {
    sendError(400, null, -32600, 'Invalid JSON-RPC message');
}
$id = $request->id ?? null;
if (property_exists($request, 'id') && !is_int($id) && !is_string($id)) {
    sendError(400, null, -32600, 'Invalid request ID');
}
$version = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? '';
if ($version !== '' && !in_array($version, PROTOCOL_VERSIONS, true)) {
    sendError(400, $id, -32600, 'Unsupported MCP protocol version');
}
$method = $request->method ?? null;
if ($id !== null && $method === null && (isset($request->result) || isset($request->error))) {
    sendResponse(202);
}
if (!is_string($method)) {
    sendError(400, $id, -32600, 'Invalid request method');
}
if ($id === null) {
    sendResponse(202);
}

$params = $request->params ?? new stdClass();
if (!$params instanceof stdClass) {
    sendError(200, $id, -32602, 'Expected an object for params');
}

switch ($method) {
    case 'initialize':
        $requestedVersion = $params->protocolVersion ?? null;
        $result = [
            'protocolVersion' => in_array($requestedVersion, PROTOCOL_VERSIONS, true) ? $requestedVersion : PROTOCOL_VERSIONS[0],
            'serverInfo' => ['name' => 'Abuja Digitalstudio', 'version' => '1.0.0'],
            'capabilities' => ['tools' => new stdClass()],
        ];
        break;
    case 'ping':
        $result = new stdClass();
        break;
    case 'tools/list':
        $result = ['tools' => [STUDIO_TOOL]];
        break;
    case 'tools/call':
        $arguments = $params->arguments ?? new stdClass();
        if (($params->name ?? null) !== STUDIO_TOOL['name'] || !$arguments instanceof stdClass) {
            sendError(200, $id, -32602, 'Unknown tool or invalid arguments');
        }
        $language = $arguments->language ?? 'de';
        if (!in_array($language, ['de', 'en'], true) || array_diff(array_keys(get_object_vars($arguments)), ['language'])) {
            sendError(200, $id, -32602, 'Expected language de or en');
        }
        $document = __DIR__ . ($language === 'en' ? '/en.md' : '/index.md');
        $markdown = is_readable($document) ? file_get_contents($document) : false;
        $result = [
            'content' => [[
                'type' => 'text',
                'text' => $markdown === false ? 'The studio overview is currently unavailable.' : $markdown,
            ]],
        ];
        if ($markdown === false) {
            $result['isError'] = true;
        }
        break;
    default:
        sendError(200, $id, -32601, 'Method not found');
}

sendResponse(200, ['id' => $id, 'result' => $result]);
