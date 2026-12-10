<?php
$path = dirname(__DIR__) . '/data/site-content.js';
$data = [];
if (is_file($path)) {
    $raw = trim((string)file_get_contents($path));
    $raw = preg_replace('/^\s*window\.SITE_CONTENT\s*=\s*/', '', $raw);
    $data = json_decode(rtrim(trim((string)$raw), ';'), true);
}
$model = is_array($data) && is_array($data['model3d'] ?? null) ? $data['model3d'] : null;
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
echo json_encode(['model'=>$model], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
