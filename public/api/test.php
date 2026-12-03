<?php

header('Content-Type: application/json; charset=utf-8');

$envPath = '/var/www/astro-backend-data/config/posmovi.env';

echo json_encode([
    'success' => true,
    'env_path' => $envPath,
    'file_exists' => file_exists($envPath),
    'is_readable' => is_readable($envPath)
]);
