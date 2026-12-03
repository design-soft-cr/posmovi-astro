<?php

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    echo json_encode([
        'success' => false,
        'verified' => false,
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

$input = json_decode(
    file_get_contents('php://input'),
    true
);

$phone = is_array($input) && isset($input['phone'])
    ? preg_replace('/\D/', '', $input['phone'])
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

$verified = false;
$verificationLifetime = 300;

if (
    $phone !== ''
    && isset($_SESSION['verified_phones'][$context])
    && isset($_SESSION['verified_phones'][$context]['phone'])
    && isset($_SESSION['verified_phones'][$context]['verified_at'])
) {
    $verifiedAt = intval($_SESSION['verified_phones'][$context]['verified_at']);
    $verificationAge = time() - $verifiedAt;
    $verificationIsCurrent = $verificationAge >= 0
        && $verificationAge <= $verificationLifetime;

    if (!$verificationIsCurrent) {
        unset($_SESSION['verified_phones'][$context]);
    } else {
        $verified = $_SESSION['verified_phones'][$context]['phone'] === $phone;
    }
}

echo json_encode([
    'success' => true,
    'verified' => $verified
]);
