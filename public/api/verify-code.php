<?php

header('Content-Type: application/json; charset=utf-8');

session_name('POSMOVI_VERIFY_SESSION');

session_set_cookie_params([
    'path' => '/',
    'httponly' => true,
    'secure' => true,
    'samesite' => 'Strict'
]);

session_start();

$input = json_decode(
    file_get_contents('php://input'),
    true
);

$phone = is_array($input) && isset($input['phone'])
    ? $input['phone']
    : '';

$code = is_array($input) && isset($input['code'])
    ? $input['code']
    : '';
$context = is_array($input) && isset($input['context'])
    ? $input['context']
    : 'checkout';

if (!in_array($context, ['checkout', 'contact'], true)) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'Contexto de verificación inválido'
    ]);

    exit;
}

$phone = preg_replace('/\D/', '', $phone);
$code = preg_replace('/\D/', '', $code);

if ($phone === '' || $code === '') {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'Teléfono y código son requeridos'
    ]);

    exit;
}

$otp = isset($_SESSION['phone_verifications'][$context])
    ? $_SESSION['phone_verifications'][$context]
    : null;

if (!$otp) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'No existe una verificación pendiente'
    ]);

    exit;
}

if (time() > $otp['expires_at']) {
    unset($_SESSION['phone_verifications'][$context]);

    http_response_code(400);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'El código ha expirado'
    ]);

    exit;
}

if ($otp['phone'] !== $phone) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'El teléfono no coincide'
    ]);

    exit;
}

$attempts = isset($otp['attempts'])
    ? intval($otp['attempts'])
    : 0;

if ($attempts >= 5) {
    unset($_SESSION['phone_verifications'][$context]);

    http_response_code(429);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'Demasiados intentos. Solicita un nuevo código.'
    ]);

    exit;
}

if (!password_verify($code, $otp['code_hash'])) {
    $_SESSION['phone_verifications'][$context]['attempts'] = $attempts + 1;

    http_response_code(400);

    echo json_encode([
        'success' => false,
        'verified' => false,
        'message' => 'Código incorrecto',
        'attempts_remaining' => 4 - $attempts
    ]);

    exit;
}

$verifiedPhone = $_SESSION['phone_verifications'][$context]['phone'];

unset($_SESSION['phone_verifications'][$context]);

session_regenerate_id(true);

$_SESSION['verified_phones'][$context] = [
    'phone' => $verifiedPhone,
    'verified_at' => time()
];

echo json_encode([
    'success' => true,
    'verified' => true,
    'message' => 'Número verificado correctamente'
]);
