<?php
session_start();
$admin = __DIR__ . '/../includes/config.php';
require_once $admin;
if (empty($_SESSION['admin'])) {
    http_response_code(401);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => false, 'error' => 'ابتدا وارد پنل مدیریت شوید.'], JSON_UNESCAPED_UNICODE);
    exit;
}
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function request_data(): array {
    $data = json_decode((string)file_get_contents('php://input'), true);
    return is_array($data) ? $data : $_POST;
}
function require_csrf(array $data): void {
    $sent = (string)($data['csrf'] ?? '');
    $expected = (string)($_SESSION['model3d_csrf'] ?? '');
    if ($expected === '' || !hash_equals($expected, $sent)) reply(['ok'=>false,'error'=>'نشست منقضی شده است؛ صفحه را تازه‌سازی کنید.'], 403);
}
function site_content_path(): string { return dirname(__DIR__, 2) . '/data/site-content.js'; }
function load_site_content(): array {
    $path = site_content_path();
    if (!is_file($path)) return [];
    $raw = trim((string)file_get_contents($path));
    $raw = preg_replace('/^\s*window\.SITE_CONTENT\s*=\s*/', '', $raw);
    $raw = rtrim(trim((string)$raw), ';');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}
function save_site_content(array $content): bool {
    $path = site_content_path();
    $dir = dirname($path);
    if (!is_dir($dir) && !mkdir($dir, 0755, true)) return false;
    $json = json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP);
    if ($json === false) return false;
    $tmp = $path . '.tmp';
    if (file_put_contents($tmp, 'window.SITE_CONTENT=' . $json . ';' . PHP_EOL, LOCK_EX) === false) return false;
    return rename($tmp, $path);
}
function clean_name(string $name): string {
    $name = preg_replace('/[^A-Za-z0-9._-]/', '_', basename($name));
    return substr((string)$name, 0, 180);
}
function valid_model(string $path, string $ext): bool {
    if (!is_file($path) || filesize($path) < 12) return false;
    if ($ext === 'glb') {
        $f = fopen($path, 'rb');
        $header = $f ? fread($f, 12) : false;
        if ($f) fclose($f);
        return is_string($header) && substr($header, 0, 4) === 'glTF' && unpack('V', substr($header, 4, 4))[1] === 2;
    }
    if ($ext === 'gltf') {
        $json = json_decode((string)file_get_contents($path), true);
        if (!is_array($json) || empty($json['asset']['version'])) return false;
        foreach (($json['buffers'] ?? []) as $buffer) if (!empty($buffer['uri']) && strpos($buffer['uri'], 'data:') !== 0) return false;
        foreach (($json['images'] ?? []) as $image) if (!empty($image['uri']) && strpos($image['uri'], 'data:') !== 0) return false;
        return true;
    }
    return false;
}
function cleanup_parts(string $dir, int $count): void {
    for ($i=0; $i<$count; $i++) {
        $part = $dir . '/' . sprintf('%08d.part', $i);
        if (is_file($part)) @unlink($part);
    }
    @rmdir($dir);
}

$action = (string)($_GET['action'] ?? '');
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $action === 'csrf') {
    if (empty($_SESSION['model3d_csrf'])) $_SESSION['model3d_csrf'] = bin2hex(random_bytes(32));
    $model = load_site_content()['model3d'] ?? null;
    reply(['ok'=>true,'csrf'=>$_SESSION['model3d_csrf'],'model'=>is_array($model)?$model:null]);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(['ok'=>false,'error'=>'درخواست نامعتبر است.'], 405);
$data = request_data();
require_csrf($data);
$root = dirname(__DIR__, 2);
$uploadRoot = $root . '/mpanel/uploads/model3d';
$workRoot = $root . '/mpanel/uploads/.model3d-work';
if (!is_dir($uploadRoot) && !mkdir($uploadRoot, 0755, true)) reply(['ok'=>false,'error'=>'ساخت پوشهٔ مدل‌ها ممکن نشد.'], 500);
if (!is_dir($workRoot) && !mkdir($workRoot, 0755, true)) reply(['ok'=>false,'error'=>'ساخت پوشهٔ موقت آپلود ممکن نشد.'], 500);

if ($action === 'init') {
    $name = clean_name((string)($data['name'] ?? 'model.glb'));
    $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
    $size = filter_var($data['size'] ?? null, FILTER_VALIDATE_INT);
    $chunkSize = 2 * 1024 * 1024;
    if (!in_array($ext, ['glb','gltf'], true) || !$size || $size < 12) reply(['ok'=>false,'error'=>'فقط مدل معتبر GLB یا glTF پذیرفته می‌شود.'], 400);
    $count = (int)ceil($size / $chunkSize);
    $id = bin2hex(random_bytes(18));
    $dir = $workRoot . '/' . $id;
    if (!mkdir($dir, 0700, true)) reply(['ok'=>false,'error'=>'آماده‌سازی آپلود ممکن نشد.'], 500);
    $_SESSION['model3d_uploads'][$id] = ['name'=>$name,'ext'=>$ext,'size'=>$size,'chunks'=>$count,'chunk_size'=>$chunkSize,'created'=>time()];
    reply(['ok'=>true,'upload_id'=>$id,'chunk_size'=>$chunkSize,'chunks'=>$count]);
}

$id = (string)($data['upload_id'] ?? '');
$upload = $_SESSION['model3d_uploads'][$id] ?? null;
if (!preg_match('/^[a-f0-9]{36}$/', $id) || !is_array($upload) || time() - (int)$upload['created'] > 86400) reply(['ok'=>false,'error'=>'آپلود پیدا نشد یا منقضی شده است.'], 404);
$dir = $workRoot . '/' . $id;

if ($action === 'chunk') {
    $index = filter_var($data['index'] ?? null, FILTER_VALIDATE_INT);
    $chunk = $_FILES['chunk'] ?? null;
    if ($index === false || $index < 0 || $index >= (int)$upload['chunks'] || !$chunk || $chunk['error'] !== UPLOAD_ERR_OK) reply(['ok'=>false,'error'=>'بخش فایل دریافت نشد.'], 400);
    $expected = ($index === (int)$upload['chunks'] - 1) ? ((int)$upload['size'] - $index * (int)$upload['chunk_size']) : (int)$upload['chunk_size'];
    if ((int)$chunk['size'] !== $expected) reply(['ok'=>false,'error'=>'اندازهٔ یکی از بخش‌های فایل با دادهٔ ارسالی هماهنگ نیست.'], 400);
    $part = $dir . '/' . sprintf('%08d.part', $index);
    if (!move_uploaded_file($chunk['tmp_name'], $part)) reply(['ok'=>false,'error'=>'ذخیرهٔ بخش فایل ناموفق بود.'], 500);
    reply(['ok'=>true,'index'=>$index]);
}

if ($action === 'cancel') {
    cleanup_parts($dir, (int)$upload['chunks']);
    unset($_SESSION['model3d_uploads'][$id]);
    reply(['ok'=>true]);
}

if ($action === 'complete') {
    $assembled = $dir . '/assembled.' . $upload['ext'];
    $out = fopen($assembled, 'wb');
    if (!$out) reply(['ok'=>false,'error'=>'ساخت فایل نهایی ممکن نشد.'], 500);
    for ($i=0; $i<(int)$upload['chunks']; $i++) {
        $part = $dir . '/' . sprintf('%08d.part', $i);
        if (!is_file($part)) { fclose($out); @unlink($assembled); reply(['ok'=>false,'error'=>'یک یا چند بخش آپلود نشده‌اند.'], 400); }
        $in = fopen($part, 'rb');
        if (!$in) { fclose($out); @unlink($assembled); reply(['ok'=>false,'error'=>'خواندن بخش آپلود ناموفق بود.'], 500); }
        stream_copy_to_stream($in, $out);
        fclose($in);
    }
    fclose($out);
    if (filesize($assembled) !== (int)$upload['size'] || !valid_model($assembled, $upload['ext'])) {
        @unlink($assembled); cleanup_parts($dir, (int)$upload['chunks']); unset($_SESSION['model3d_uploads'][$id]);
        reply(['ok'=>false,'error'=>'فایل کامل نیست یا ساختار GLB/glTF معتبر ندارد. برای مدل‌های glTF، فایل باید همهٔ منابع را به‌صورت data URI درون خود داشته باشد.'], 415);
    }
    $fileName = 'model_' . bin2hex(random_bytes(16)) . '.' . $upload['ext'];
    $target = $uploadRoot . '/' . $fileName;
    if (!rename($assembled, $target)) { cleanup_parts($dir, (int)$upload['chunks']); unset($_SESSION['model3d_uploads'][$id]); reply(['ok'=>false,'error'=>'انتقال فایل مدل به محل نهایی ناموفق بود.'], 500); }
    cleanup_parts($dir, (int)$upload['chunks']);
    unset($_SESSION['model3d_uploads'][$id]);
    $content = load_site_content();
    $previous = $content['model3d']['path'] ?? '';
    $content['model3d'] = ['path'=>'mpanel/uploads/model3d/' . $fileName,'name'=>$upload['name'],'size'=>(int)$upload['size'],'updated_at'=>gmdate('c')];
    if (!save_site_content($content)) { @unlink($target); reply(['ok'=>false,'error'=>'ثبت مدل در تنظیمات سایت ناموفق بود.'], 500); }
    if (is_string($previous) && preg_match('#^mpanel/uploads/model3d/model_[a-f0-9]+\.(glb|gltf)$#', $previous)) @unlink($root . '/' . $previous);
    reply(['ok'=>true,'model'=>$content['model3d']]);
}

if ($action === 'delete') {
    $content = load_site_content();
    $previous = $content['model3d']['path'] ?? '';
    unset($content['model3d']);
    if (!save_site_content($content)) reply(['ok'=>false,'error'=>'حذف تنظیمات مدل انجام نشد.'], 500);
    if (is_string($previous) && preg_match('#^mpanel/uploads/model3d/model_[a-f0-9]+\.(glb|gltf)$#', $previous)) @unlink($root . '/' . $previous);
    reply(['ok'=>true]);
}
reply(['ok'=>false,'error'=>'عملیات ناشناخته است.'], 404);
