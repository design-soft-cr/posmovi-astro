<?php

header('Content-Type: application/json; charset=utf-8');

// ========================================
// 1. Leer datos enviados desde Astro
// ========================================

$input = json_decode(
    file_get_contents('php://input'),
    true
);

$phone = isset($input['phone']) ? $input['phone'] : '';
$isResend = is_array($input)
    && isset($input['resend'])
    && $input['resend'] === true;
$context = is_array($input) && isset($input['context'])
    ? $input['context']
    : 'checkout';
$turnstileToken = is_array($input) && isset($input['turnstile_token'])
    ? trim(strval($input['turnstile_token']))
    : '';

if (!in_array($context, ['checkout', 'contact'], true)) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Contexto de verificación inválido'
    ]);

    exit;
}

// Quitar +, espacios, guiones, etc.
// +506 6005 8595 -> 50660058595
$phone = preg_replace('/\D/', '', $phone);

if ($phone === '') {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Número de teléfono requerido'
    ]);

    exit;
}


// ========================================
// 2. Leer .env privado
// ========================================

$envPath = '/var/www/astro-backend-data/config/posmovi.env';

if (!file_exists($envPath)) {
    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'No se encontró la configuración privada'
    ]);

    exit;
}

$env = [];

$lines = file(
    $envPath,
    FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES
);

foreach ($lines as $line) {

    $line = trim($line);

    if ($line === '' || substr($line, 0, 1) === '#') {
        continue;
    }

    $parts = explode('=', $line, 2);

    if (count($parts) === 2) {
        $env[trim($parts[0])] = trim($parts[1]);
    }
}

if ($context === 'contact') {
    $turnstileSecret = isset($env['TURNSTILE_SECRET_KEY'])
        ? $env['TURNSTILE_SECRET_KEY']
        : '';

    if ($turnstileSecret === '') {
        http_response_code(500);

        echo json_encode([
            'success' => false,
            'message' => 'Turnstile no está configurado'
        ]);

        exit;
    }

    if ($turnstileToken === '') {
        http_response_code(400);

        echo json_encode([
            'success' => false,
            'message' => 'Completa la verificación anti-spam.'
        ]);

        exit;
    }

    $turnstileCurl = curl_init(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify'
    );

    curl_setopt_array($turnstileCurl, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_POSTFIELDS => http_build_query([
            'secret' => $turnstileSecret,
            'response' => $turnstileToken,
            'remoteip' => isset($_SERVER['REMOTE_ADDR'])
                ? $_SERVER['REMOTE_ADDR']
                : ''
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


// ========================================
// 3. Obtener secretos
// ========================================

$accessToken = isset($env['META_WHATSAPP_ACCESS_TOKEN'])
    ? $env['META_WHATSAPP_ACCESS_TOKEN']
    : '';

$phoneNumberId = isset($env['META_WHATSAPP_PHONE_NUMBER_ID'])
    ? $env['META_WHATSAPP_PHONE_NUMBER_ID']
    : '';

if ($accessToken === '' || $phoneNumberId === '') {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'Credenciales de Meta no configuradas'
    ]);

    exit;
}


// ========================================
// 4. Generar y guardar OTP en la sesión
// ========================================

session_name('POSMOVI_VERIFY_SESSION');

session_set_cookie_params([
    'path' => '/',
    'httponly' => true,
    'secure' => true,
    'samesite' => 'Strict'
]);

session_start();

$resendCooldown = 30;
$existingOtp = isset($_SESSION['phone_verifications'][$context])
    ? $_SESSION['phone_verifications'][$context]
    : null;

if (
    is_array($existingOtp)
    && isset($existingOtp['phone'], $existingOtp['sent_at'], $existingOtp['expires_at'])
    && $existingOtp['phone'] === $phone
) {
    $elapsed = time() - intval($existingOtp['sent_at']);
    $retryAfter = $resendCooldown - $elapsed;
    $expiresIn = intval($existingOtp['expires_at']) - time();

    if ($expiresIn > 0 && !$isResend) {
        echo json_encode([
            'success' => true,
            'pending' => true,
            'reused' => true,
            'message' => 'Ya existe un código pendiente para este número.',
            'phone' => $phone,
            'expires_in' => $expiresIn,
            'resend_after' => max(0, $retryAfter)
        ]);

        exit;
    }

    if ($isResend && $expiresIn > 0 && $retryAfter > 0) {
        http_response_code(429);

        echo json_encode([
            'success' => false,
            'message' => 'Espera antes de solicitar otro código.',
            'retry_after' => $retryAfter
        ]);

        exit;
    }
}

$code = strval(random_int(100000, 999999));

$_SESSION['phone_verifications'][$context] = [
    'phone' => $phone,
    'code_hash' => password_hash($code, PASSWORD_DEFAULT),
    'expires_at' => time() + 300,
    'attempts' => 0,
    'sent_at' => time()
];


// ========================================
// 5. Payload de WhatsApp
// ========================================

$payload = [
    'messaging_product' => 'whatsapp',

    'to' => $phone,

    'type' => 'template',

    'template' => [

        'name' => 'code_verification_whatsapp',

        'language' => [
            'code' => 'es'
        ],

        'components' => [

            [
                'type' => 'body',

                'parameters' => [
                    [
                        'type' => 'text',
                        'text' => $code
                    ]
                ]
            ],

            [
                'type' => 'button',
                'sub_type' => 'url',
                'index' => '0',

                'parameters' => [
                    [
                        'type' => 'text',
                        'text' => $code
                    ]
                ]
            ]
        ]
    ]
];


// ========================================
// 6. Llamar a Meta
// ========================================

$url = 'https://graph.facebook.com/v22.0/'
     . $phoneNumberId
     . '/messages';

$curl = curl_init($url);

curl_setopt_array($curl, [

    CURLOPT_POST => true,

    CURLOPT_RETURNTRANSFER => true,

    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $accessToken,
        'Content-Type: application/json'
    ],

    CURLOPT_POSTFIELDS => json_encode($payload)
]);

$response = curl_exec($curl);

$curlError = curl_error($curl);

$statusCode = curl_getinfo(
    $curl,
    CURLINFO_HTTP_CODE
);

curl_close($curl);


// ========================================
// 7. Error de CURL
// ========================================

if ($curlError) {
    unset($_SESSION['phone_verifications'][$context]);

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'Error conectando con Meta'
    ]);

    exit;
}


// ========================================
// 8. Respuesta de Meta
// ========================================

if ($statusCode >= 200 && $statusCode < 300) {

    echo json_encode([
        'success' => true,
        'pending' => true,
        'reused' => false,
        'message' => 'Solicitud enviada a WhatsApp',
        'phone' => $phone,
        'expires_in' => 300,
        'resend_after' => $resendCooldown
    ]);

} else {
    unset($_SESSION['phone_verifications'][$context]);

    http_response_code($statusCode);

    echo json_encode([
        'success' => false,
        'message' => 'Meta rechazó la solicitud',
        'status' => $statusCode
    ]);
}
