<?php
declare(strict_types=1);

/**
 * ECUADOR-IT v2 — Endpoint Seguro de Contacto para Hostinger PHP 8.1+
 * Ruta pública: POST /api/contact (reescrita a /api/contact.php vía .htaccess)
 * Seguridad: Origin allowlist, 16 KB max, Rate Limit por IP (5/15 min),
 * Honeypot silencioso, lista blanca de servicios, anti-CRLF y SMTP STARTTLS :587.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

function jsonResponse(int $status, array $payload, array $extraHeaders = []): never {
    http_response_code($status);
    foreach ($extraHeaders as $k => $v) {
        header("$k: $v");
    }
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, ['error' => 'Método no permitido.']);
}

// 1. Validación estricta de Origin
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = [
    'https://www.ecuador-it.com',
    'https://ecuador-it.com',
    'https://it.ecuador-it.com',
];
if ($origin !== '' && !in_array($origin, $allowedOrigins, true)) {
    jsonResponse(403, ['error' => 'Origen no autorizado.']);
}

// 2. Límite estricto de tamaño (16 KB)
$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 16384) {
    jsonResponse(413, ['error' => 'La solicitud excede el tamaño permitido.']);
}

// 3. Rate Limiting por IP (5 envíos / 15 min)
function checkFileRateLimit(string $bucket, int $maxHits, int $windowSeconds): array {
    $hash = hash('sha256', $bucket);
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . "ecit_rl_{$hash}.json";
    $now = time();
    $hits = [];

    if (is_file($file)) {
        $raw = @file_get_contents($file);
        $decoded = is_string($raw) ? json_decode($raw, true) : null;
        if (is_array($decoded)) {
            $hits = array_values(array_filter($decoded, fn($ts) => is_int($ts) && ($now - $ts) < $windowSeconds));
        }
    }

    if (count($hits) >= $maxHits) {
        $oldest = $hits[0] ?? $now;
        $retryAfter = max(1, $windowSeconds - ($now - $oldest));
        return ['allowed' => false, 'retryAfter' => $retryAfter];
    }

    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
    return ['allowed' => true, 'retryAfter' => 0];
}

$clientIp = $_SERVER['HTTP_CF_CONNECTING_IP']
    ?? (isset($_SERVER['HTTP_X_FORWARDED_FOR']) ? trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0]) : null)
    ?? ($_SERVER['REMOTE_ADDR'] ?? 'unknown');

$rate = checkFileRateLimit("contact:{$clientIp}", 5, 900);
if (!$rate['allowed']) {
    jsonResponse(
        429,
        ['error' => 'Demasiados envíos en poco tiempo. Por favor intenta en unos minutos.'],
        ['Retry-After' => (string)$rate['retryAfter']]
    );
}

// 4. Parseo y validación de campos
$rawBody = file_get_contents('php://input');
if (!is_string($rawBody) || strlen($rawBody) > 16384) {
    jsonResponse(400, ['error' => 'Formato de solicitud inválido.']);
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    jsonResponse(400, ['error' => 'Formato de solicitud inválido.']);
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$service = trim((string)($data['service'] ?? 'Consulta general'));
$message = trim((string)($data['message'] ?? ''));
$website = trim((string)($data['website'] ?? ''));

// Honeypot anti-spam silencioso
if ($website !== '') {
    jsonResponse(200, ['message' => 'Consulta recibida correctamente.']);
}

$noControlRegex = '/^[^\r\n\x00-\x1F\x7F]*$/u';

if (mb_strlen($name) < 2 || mb_strlen($name) > 80 || !preg_match($noControlRegex, $name)) {
    jsonResponse(400, ['error' => 'Ingrese su nombre completo (entre 2 y 80 caracteres).']);
}
if (mb_strlen($email) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match($noControlRegex, $email)) {
    jsonResponse(400, ['error' => 'Ingrese un correo electrónico válido.']);
}
if (mb_strlen($phone) > 20 || !preg_match('/^[+\d\s()-]*$/', $phone)) {
    jsonResponse(400, ['error' => 'Teléfono inválido (máximo 20 caracteres).']);
}
if (mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
    jsonResponse(400, ['error' => 'El detalle debe tener entre 10 y 5000 caracteres.']);
}

$allowedServices = [
    'Seguridad Informática',
    'Soporte a Servidores',
    'Soporte Técnico',
    'Hosting | Diseño Web',
    'Desarrollo de Sistemas',
    'Diseño Gráfico',
    'Consulta general',
];
if (!in_array($service, $allowedServices, true)) {
    $service = 'Consulta general';
}

// 5. Configuración SMTP directa (el administrador de cPanel puede completar SMTP_PASSWORD aquí
//    directamente en el servidor; NUNCA subir la contraseña real a GitHub).
//    Si queda vacío aquí, intentará leer automáticamente ../.ecuador-it-secrets.php o variables de entorno.
$SMTP_CONFIG = [
    'SMTP_HOST' => 'mail.ecuador-it.com',
    'SMTP_PORT' => '587',
    'SMTP_USERNAME' => 'info@ecuador-it.com',
    'SMTP_PASSWORD' => '', // <-- Completar SOLO en cPanel (public_html/api/contact.php)
    'SMTP_USE_TLS' => 'true',
    'SMTP_FROM_EMAIL' => 'info@ecuador-it.com',
    'SMTP_FROM_NAME' => 'ECUADOR-IT Ciberseguridad',
    'CONTACT_TO_EMAIL' => 'info@ecuador-it.com',
];

$secrets = [];
$docRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
$candidatePaths = array_filter([
    $docRoot !== '' ? dirname($docRoot) . '/.ecuador-it-secrets.php' : null,
    dirname(__DIR__, 2) . '/.ecuador-it-secrets.php',
]);
foreach ($candidatePaths as $path) {
    if (is_file($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            $secrets = $loaded;
            break;
        }
    }
}

$getSecret = static function (string $key, string $default = '') use ($SMTP_CONFIG, $secrets): string {
    if (isset($SMTP_CONFIG[$key]) && is_string($SMTP_CONFIG[$key]) && $SMTP_CONFIG[$key] !== '') {
        return $SMTP_CONFIG[$key];
    }
    if (isset($secrets[$key]) && is_string($secrets[$key]) && $secrets[$key] !== '') {
        return $secrets[$key];
    }
    $env = getenv($key);
    return ($env !== false && $env !== '') ? $env : $default;
};

$smtpHost = $getSecret('SMTP_HOST', 'mail.ecuador-it.com');
$smtpPort = (int)$getSecret('SMTP_PORT', '587');
$smtpUser = $getSecret('SMTP_USERNAME', 'info@ecuador-it.com');
$smtpPass = $getSecret('SMTP_PASSWORD', '');
$smtpUseTls = strtolower($getSecret('SMTP_USE_TLS', 'true')) === 'true';
$fromEmail = $getSecret('SMTP_FROM_EMAIL', 'info@ecuador-it.com');
$fromName = $getSecret('SMTP_FROM_NAME', 'ECUADOR-IT Ciberseguridad');
$toEmail = $getSecret('CONTACT_TO_EMAIL', $fromEmail);

if ($smtpHost === '' || $smtpUser === '' || $smtpPass === '') {
    jsonResponse(503, [
        'error' => 'El servicio de correo aún no está configurado en el servidor. Escríbenos por WhatsApp al +593 995 284 856.',
    ]);
}

// 6. Cliente SMTP STARTTLS nativo (0 dependencias externas)
function smtpRead($fp): string {
    $response = '';
    while ($line = fgets($fp, 515)) {
        $response .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $response;
}

function smtpCmd($fp, string $cmd, array $expectedCodes): void {
    fwrite($fp, $cmd . "\r\n");
    $resp = smtpRead($fp);
    $code = (int)substr($resp, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException("SMTP error ($code)");
    }
}

function sendViaSmtp(
    string $host,
    int $port,
    bool $useTls,
    string $user,
    string $pass,
    string $fromEmail,
    string $fromName,
    string $toEmail,
    string $replyTo,
    string $subject,
    string $htmlBody
): void {
    $transport = ($port === 465) ? "ssl://{$host}:{$port}" : "tcp://{$host}:{$port}";
    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
        ],
    ]);

    $fp = @stream_socket_client($transport, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        throw new RuntimeException('SMTP connection failed');
    }
    stream_set_timeout($fp, 15);

    try {
        $greeting = smtpRead($fp);
        if ((int)substr($greeting, 0, 3) !== 220) {
            throw new RuntimeException('SMTP greeting failed');
        }

        $ehloHost = 'www.ecuador-it.com';
        smtpCmd($fp, "EHLO {$ehloHost}", [250]);

        if ($useTls && $port !== 465) {
            smtpCmd($fp, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('STARTTLS handshake failed');
            }
            smtpCmd($fp, "EHLO {$ehloHost}", [250]);
        }

        smtpCmd($fp, 'AUTH LOGIN', [334]);
        smtpCmd($fp, base64_encode($user), [334]);
        smtpCmd($fp, base64_encode($pass), [235]);

        smtpCmd($fp, "MAIL FROM:<{$fromEmail}>", [250]);
        smtpCmd($fp, "RCPT TO:<{$toEmail}>", [250, 251]);
        smtpCmd($fp, 'DATA', [354]);

        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $encodedFromName = '=?UTF-8?B?' . base64_encode(str_replace('"', '', $fromName)) . '?=';
        $dateHeader = gmdate('D, d M Y H:i:s +0000');

        $headers = [
            "Date: {$dateHeader}",
            "From: {$encodedFromName} <{$fromEmail}>",
            "To: <{$toEmail}>",
            "Reply-To: <{$replyTo}>",
            "Subject: {$encodedSubject}",
            'MIME-Version: 1.0',
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];

        $payload = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody));
        $payload = str_replace("\r\n.", "\r\n..", $payload);

        fwrite($fp, $payload . "\r\n.\r\n");
        $dataResp = smtpRead($fp);
        if ((int)substr($dataResp, 0, 3) !== 250) {
            throw new RuntimeException('SMTP DATA rejected');
        }

        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

$safeName = htmlspecialchars($name, ENT_QUOTES | ENT_HTML5, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES | ENT_HTML5, 'UTF-8');
$safePhone = htmlspecialchars($phone !== '' ? $phone : 'No proporcionado', ENT_QUOTES | ENT_HTML5, 'UTF-8');
$safeService = htmlspecialchars($service, ENT_QUOTES | ENT_HTML5, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES | ENT_HTML5, 'UTF-8'));

$html = "
  <h2>Nueva consulta desde ecuador-it.com</h2>
  <p><strong>Nombre:</strong> {$safeName}</p>
  <p><strong>Correo:</strong> {$safeEmail}</p>
  <p><strong>Teléfono:</strong> {$safePhone}</p>
  <p><strong>Área de interés:</strong> {$safeService}</p>
  <hr />
  <p><strong>Mensaje:</strong></p>
  <p>{$safeMessage}</p>
";

try {
    sendViaSmtp(
        $smtpHost,
        $smtpPort,
        $smtpUseTls,
        $smtpUser,
        $smtpPass,
        $fromEmail,
        $fromName,
        $toEmail,
        $email,
        "[ECUADOR-IT Web] {$service} — {$name}",
        $html
    );

    jsonResponse(200, [
        'message' => 'Gracias por contactarnos. Un especialista de ECUADOR-IT te responderá pronto.',
    ]);
} catch (Throwable) {
    jsonResponse(502, [
        'error' => 'No se pudo entregar el correo en este momento. Intenta nuevamente o escríbenos por WhatsApp al +593 995 284 856.',
    ]);
}
