<?php

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    echo json_encode([
        'success' => false,
        'message' => 'Método no permitido'
    ]);

    exit;
}

session_name('POSMOVI_VERIFY_SESSION');

session_set_cookie_params([
    'path' => '/',
    'httponly' => true,
    'secure' => true,
    'samesite' => 'Strict'
]);

session_start();

$input = json_decode(file_get_contents('php://input'), true);

if (!is_array($input)) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Solicitud inválida'
    ]);

    exit;
}

$honeypot = isset($input['honeypot']) ? trim(strval($input['honeypot'])) : '';

if ($honeypot !== '') {
    echo json_encode([
        'success' => true,
        'message' => 'Solicitud recibida'
    ]);

    exit;
}

$name = isset($input['name']) ? trim(strval($input['name'])) : '';
$email = isset($input['email']) ? trim(strval($input['email'])) : '';
$phone = isset($input['phone']) ? trim(strval($input['phone'])) : '';
$subject = isset($input['subject']) ? trim(strval($input['subject'])) : '';
$message = isset($input['message']) ? trim(strval($input['message'])) : '';
$turnstileToken = isset($input['turnstile_token'])
    ? trim(strval($input['turnstile_token']))
    : '';
$normalizedPhone = preg_replace('/\D/', '', $phone);

if (
    strlen($name) < 3
    || strlen($name) > 120
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || strlen($email) > 120
    || strlen($normalizedPhone) < 5
    || strlen($normalizedPhone) > 18
    || $subject === ''
    || strlen($subject) > 120
    || strlen($message) > 1200
) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Revisa los datos del formulario e intenta nuevamente.'
    ]);

    exit;
}

$verification = isset($_SESSION['verified_phones']['contact'])
    ? $_SESSION['verified_phones']['contact']
    : null;
$verificationLifetime = 300;
$verificationIsCurrent = is_array($verification)
    && isset($verification['phone'], $verification['verified_at'])
    && $verification['phone'] === $normalizedPhone
    && time() - intval($verification['verified_at']) >= 0
    && time() - intval($verification['verified_at']) <= $verificationLifetime;

if (!$verificationIsCurrent) {
    unset($_SESSION['verified_phones']['contact']);
    http_response_code(403);

    echo json_encode([
        'success' => false,
        'message' => 'La verificación de WhatsApp venció o no corresponde a este número.'
    ]);

    exit;
}

$lastSubmission = isset($_SESSION['last_contact_submission'])
    ? intval($_SESSION['last_contact_submission'])
    : 0;

if ($lastSubmission > 0 && time() - $lastSubmission < 60) {
    http_response_code(429);

    echo json_encode([
        'success' => false,
        'message' => 'Espera un minuto antes de enviar otra solicitud.'
    ]);

    exit;
}

$env = [];
$envPath = '/var/www/astro-backend-data/config/posmovi.env';

if (file_exists($envPath)) {
    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || substr($line, 0, 1) === '#') continue;

        $parts = explode('=', $line, 2);
        if (count($parts) === 2) {
            $env[trim($parts[0])] = trim($parts[1], " \t\n\r\0\x0B\"'");
        }
    }
}

$turnstileSecret = isset($env['TURNSTILE_SECRET_KEY'])
    ? $env['TURNSTILE_SECRET_KEY']
    : '';

if ($turnstileSecret !== '') {
    if ($turnstileToken === '') {
        http_response_code(400);

        echo json_encode([
            'success' => false,
            'message' => 'Completa la verificación anti-spam.'
        ]);

        exit;
    }

    $turnstileCurl = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt_array($turnstileCurl, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_POSTFIELDS => http_build_query([
            'secret' => $turnstileSecret,
            'response' => $turnstileToken,
            'remoteip' => isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : ''
        ])
    ]);

    $turnstileResponse = curl_exec($turnstileCurl);
    $turnstileError = curl_error($turnstileCurl);
    curl_close($turnstileCurl);
    $turnstileData = json_decode($turnstileResponse, true);

    $expectedHostname = isset($env['SITE_URL'])
        ? parse_url($env['SITE_URL'], PHP_URL_HOST)
        : 'posmovi.com';

    $turnstileIsValid =
        !$turnstileError
        && is_array($turnstileData)
        && !empty($turnstileData['success'])
        && isset($turnstileData['action'])
        && $turnstileData['action'] === 'contact'
        && isset($turnstileData['hostname'])
        && $turnstileData['hostname'] === $expectedHostname;

    if (!$turnstileIsValid) {
        http_response_code(400);

        echo json_encode([
            'success' => false,
            'message' => 'No pudimos confirmar la verificación anti-spam.'
        ]);

        exit;
    }
}

$escape = static function ($value) {
    return htmlspecialchars(strval($value), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
};

$safeMessage = $message !== '' ? $escape($message) : 'Sin mensaje adicional';
$htmlTemplate = '<!doctype html><html lang="es"><head><meta charset="UTF-8"><style>'
    . 'body{font-family:Arial,sans-serif;background:#f8fafc;margin:0;padding:20px;color:#0f172a}'
    . '.container{max-width:640px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0}'
    . '.header{padding:28px 32px;background:#00133f;color:#fff}.header h1{margin:0;font-size:22px}'
    . '.header p{margin:8px 0 0;color:#cbd5e1;font-size:14px}.content{padding:28px 32px}'
    . '.field{margin-bottom:18px}.label{display:block;margin-bottom:6px;font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b}'
    . '.value{padding:12px 14px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;font-size:15px;line-height:1.55;color:#0f172a}'
    . '.footer{padding:18px 32px;border-top:1px solid #e2e8f0;background:#f8fafc;color:#64748b;font-size:12px}'
    . '</style></head><body><div class="container"><div class="header"><h1>Nueva solicitud de contacto - POSMOVI</h1>'
    . '<p>Mensaje enviado desde la página de contacto del sitio web.</p></div><div class="content">'
    . '<div class="field"><span class="label">Nombre</span><div class="value">' . $escape($name) . '</div></div>'
    . '<div class="field"><span class="label">Correo</span><div class="value">' . $escape($email) . '</div></div>'
    . '<div class="field"><span class="label">WhatsApp verificado</span><div class="value">' . $escape($phone) . '</div></div>'
    . '<div class="field"><span class="label">Asunto</span><div class="value">' . $escape($subject) . '</div></div>'
    . '<div class="field"><span class="label">Mensaje</span><div class="value" style="white-space:pre-wrap">' . $safeMessage . '</div></div>'
    . '</div><div class="footer">POSMOVI ' . date('Y') . '</div></div></body></html>';

$contactEndpoint = isset($env['CONTACT_API'])
    ? $env['CONTACT_API']
    : (isset($env['PUBLIC_CONTACT_API'])
        ? $env['PUBLIC_CONTACT_API']
        : 'https://www.posfacturar.com/designsoft_app/public/sales/sendContactEmail');

$query = http_build_query([
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'subject' => $subject,
    'message' => $message,
    'html_template' => $htmlTemplate
]);

$contactCurl = curl_init($contactEndpoint . '?' . $query);
curl_setopt_array($contactCurl, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_MAXREDIRS => 3,
    CURLOPT_TIMEOUT => 20
]);

curl_exec($contactCurl);
$contactError = curl_error($contactCurl);
$contactStatus = curl_getinfo($contactCurl, CURLINFO_HTTP_CODE);
curl_close($contactCurl);

if ($contactError || $contactStatus < 200 || $contactStatus >= 300) {
    http_response_code(502);

    echo json_encode([
        'success' => false,
        'message' => 'No pudimos enviar tu solicitud en este momento.'
    ]);

    exit;
}

$_SESSION['last_contact_submission'] = time();
unset($_SESSION['verified_phones']['contact']);
unset($_SESSION['phone_verifications']['contact']);

echo json_encode([
    'success' => true,
    'message' => 'Solicitud enviada correctamente'
]);
