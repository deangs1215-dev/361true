<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

function respond(int $status, bool $sent = false): void
{
    http_response_code($status);
    echo json_encode(['sent' => $sent]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405);
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($contentType !== 'application/json') {
    respond(415);
}

$body = file_get_contents('php://input', false, null, 0, 65537);
if ($body === false || strlen($body) > 65536) {
    respond(413);
}

$fields = json_decode($body, true);
if (!is_array($fields)) {
    respond(400);
}
if (($fields['Website'] ?? '') !== '') {
    respond(400);
}

$limits = [
    'Name' => 480,
    'Company' => 480,
    'Email' => 254,
    'Telephone' => 480,
    'Primary solution' => 200,
    'Preferred contact' => 20,
    'Business requirements' => 12000,
    'Selected modules' => 500,
];
$required = ['Name', 'Company', 'Email', 'Business requirements'];
$lines = [];
foreach ($limits as $name => $limit) {
    $value = $fields[$name] ?? '';
    if (!is_string($value) || strlen($value) > $limit) {
        respond(422);
    }
    $value = trim($value);
    if (in_array($name, $required, true) && $value === '') {
        respond(422);
    }
    $lines[] = $name . ': ' . ($value === '' ? 'Not provided' : $value);
}

$email = trim($fields['Email']);
if (preg_match('/[\r\n\x00]/', $email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422);
}

$recipient = 'dean@361true.co.za';
$headers = [
    'From' => '361TRUE Website <' . $recipient . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
$message = chunk_split(base64_encode(implode("\n\n", $lines)));
if (!mail($recipient, 'New 361TRUE website enquiry', $message, $headers)) {
    respond(503);
}

respond(200, true);
