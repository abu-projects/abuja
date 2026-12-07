<?php
/** ALL-INKL contact endpoint. Configure config.php or server environment variables.
 * Enable reCAPTCHA v3 with RECAPTCHA_SECRET_KEY and RECAPTCHA_HOSTNAME.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
$configPath = __DIR__ . '/config.php';
$config = is_file($configPath) ? require $configPath : [];
$recipient = getenv('CONTACT_EMAIL') ?: ($config['recipient'] ?? 'tanja@abuja.ch');
$sender = getenv('MAIL_FROM') ?: ($config['sender'] ?? 'info@abuja.ch');
$captchaSecret = getenv('RECAPTCHA_SECRET_KEY') ?: '';
$testSetting = getenv('CONTACT_TEST_MODE');
$testMode = filter_var($testSetting !== false ? $testSetting : ($config['test_mode'] ?? false), FILTER_VALIDATE_BOOLEAN);

function respond(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function value(string $key, int $limit): string {
    $input = $_POST[$key] ?? '';
    if (!is_string($input) || strlen($input) > $limit) {
        respond(422, ['success' => false, 'message' => 'Bitte prüfe deine Eingaben.']);
    }
    return trim($input);
}
function validAddress(string $address): bool {
    return !preg_match('/[\r\n\x00]/', $address) && filter_var($address, FILTER_VALIDATE_EMAIL) !== false;
}

if (!validAddress($recipient) || !validAddress($sender)) {
    respond(503, ['success' => false, 'message' => 'E-Mail-Versand ist momentan nicht verfügbar.']);
}
$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method === 'OPTIONS') {
    header('Allow: POST, OPTIONS');
    header('X-Marknate-Delivery: server');
    header('X-Marknate-Test: ' . ($testMode ? 'yes' : 'no'));
    header('X-Marknate-Captcha: ' . ($captchaSecret !== '' ? 'recaptcha' : 'none'));
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    respond(405, ['success' => false, 'message' => 'Methode nicht erlaubt.']);
}
header('X-Marknate-Test: ' . ($testMode ? 'yes' : 'no'));
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) {
    respond(413, ['success' => false, 'message' => 'Die Anfrage ist zu gross.']);
}
if (value('website', 500) !== '') {
    respond(200, ['success' => true]);
}
$name = value('name', 200);
$email = value('email', 254);
$company = value('company', 200);
$interest = value('interest', 120);
$message = value('message', 10000);
$privacy = value('privacy', 10);
if ($name === '' || preg_match('/[\r\n\x00-\x1f\x7f]/', $name)
    || !validAddress($email) || strlen($message) < 10 || $privacy !== 'yes') {
    respond(422, ['success' => false, 'message' => 'Bitte prüfe Name, E-Mail, Nachricht und Datenschutz-Zustimmung.']);
}

// Tokens are verified on the server whenever reCAPTCHA is enabled.
if ($captchaSecret !== '') {
    $token = value('recaptchaToken', 4096);
    if ($token === '' || !function_exists('curl_init')) {
        respond(503, ['success' => false, 'message' => 'Spam-Schutz ist momentan nicht verfügbar.']);
    }
    $curl = curl_init('https://www.google.com/recaptcha/api/siteverify');
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query(['secret' => $captchaSecret, 'response' => $token]),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_TIMEOUT => 8,
    ]);
    $result = curl_exec($curl);
    $httpStatus = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);
    $captcha = is_string($result) ? json_decode($result, true) : null;
    $hostname = getenv('RECAPTCHA_HOSTNAME') ?: 'abuja.ch';
    if ($httpStatus !== 200 || !is_array($captcha) || empty($captcha['success'])
        || ($captcha['action'] ?? '') !== 'kontaktformular'
        || ($captcha['hostname'] ?? '') !== $hostname || ($captcha['score'] ?? 0) < 0.5) {
        respond(422, ['success' => false, 'message' => 'Spam-Prüfung fehlgeschlagen. Bitte versuche es erneut.']);
    }
}

// File locking makes the per-IP limit reliable across simultaneous PHP requests.
$rateFile = sys_get_temp_dir() . '/marknate-contact-' . hash('sha256', __FILE__ . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
$lock = @fopen($rateFile, 'c+');
if (!$lock || !flock($lock, LOCK_EX)) {
    if ($lock) fclose($lock);
    respond(503, ['success' => false, 'message' => 'Bitte versuche es später erneut.']);
}
$now = time();
$attempts = json_decode(stream_get_contents($lock), true);
$attempts = is_array($attempts) ? array_values(array_filter($attempts, static fn($time) => is_int($time) && $time > $now - 600)) : [];
if (count($attempts) >= 5) {
    flock($lock, LOCK_UN);
    fclose($lock);
    header('Retry-After: 600');
    respond(429, ['success' => false, 'message' => 'Zu viele Anfragen. Bitte warte einige Minuten.']);
}
$attempts[] = $now;
ftruncate($lock, 0);
rewind($lock);
fwrite($lock, json_encode($attempts));
fflush($lock);
flock($lock, LOCK_UN);
fclose($lock);

$date = gmdate('c');
$textBody = implode("\n", [
    $testMode ? 'TEST — Abuja Kontaktformular' : 'Neue Kontaktanfrage über abuja.ch',
    '', 'Name: ' . $name, 'E-Mail: ' . $email, 'Firma: ' . ($company ?: '—'),
    'Thema: ' . ($interest ?: '—'), '', 'Nachricht:', $message, '',
    'Gesendet am: ' . $date, 'Datenschutz akzeptiert: Ja',
]);
$template = @file_get_contents(__DIR__ . '/contact-email.html');
if ($template === false) {
    error_log('Abuja contact email template could not be read.');
    respond(503, ['success' => false, 'message' => 'E-Mail-Versand ist momentan nicht verfügbar.']);
}
$escape = static fn(string $text): string => htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$htmlBody = strtr($template, [
    '{{name}}' => $escape($name),
    '{{email}}' => $escape($email),
    '{{reply_address}}' => str_replace('%40', '@', rawurlencode($email)),
    '{{company}}' => $escape($company !== '' ? $company : '—'),
    '{{interest}}' => $escape($interest !== '' ? $interest : '—'),
    '{{message}}' => nl2br($escape($message), false),
    '{{metadata}}' => $escape('Gesendet am: ' . $date . ' · Datenschutz akzeptiert: Ja'),
]);

$boundary = 'abuja-' . bin2hex(random_bytes(16));
$body = '';
foreach (['text/plain' => $textBody, 'text/html' => $htmlBody] as $type => $content) {
    $body .= "--{$boundary}\r\nContent-Type: {$type}; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($content));
}
$body .= "--{$boundary}--\r\n";

$subject = ($testMode ? '[Abuja TEST]' : '[Abuja Kontaktformular]') . ' Neue Anfrage';
$headers = [
    'From' => 'Abuja Website <' . $sender . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'multipart/alternative; boundary="' . $boundary . '"',
];
$envelopeSender = '-f' . escapeshellarg($sender);
if (!mail($recipient, $subject, $body, $headers, $envelopeSender)) {
    respond(502, ['success' => false, 'message' => 'E-Mail-Versand fehlgeschlagen. Bitte versuche es später erneut.']);
}
respond(200, ['success' => true]);
