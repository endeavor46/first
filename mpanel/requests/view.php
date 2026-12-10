<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){
    header("Location: ../login.php");
    exit();
}

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($id <= 0) {
    header("Location: index.php");
    exit();
}

$stmt = $pdo->prepare("SELECT * FROM patient_requests WHERE id = :id");
$stmt->execute([":id" => $id]);
$request = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$request) {
    header("Location: index.php");
    exit();
}

if ((int)$request['is_read'] === 0) {
    $pdo->prepare("UPDATE patient_requests SET is_read = 1 WHERE id = :id")->execute([":id" => $id]);
}

$filesStmt = $pdo->prepare("SELECT * FROM patient_request_files WHERE request_id = :id ORDER BY id ASC");
$filesStmt->execute([":id" => $id]);
$files = $filesStmt->fetchAll(PDO::FETCH_ASSOC);

?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<title>مشاهده درخواست بیمار | پنل مدیریت آرنگ</title>
<link rel="stylesheet" href="../css/style.css">
<style>
    .back-link{display:inline-block;margin-bottom:20px;color:#335f8a;text-decoration:none;font-size:14px;}
    .info-box{background:white;padding:25px 30px;border-radius:20px;box-shadow:0 10px 30px #eee;}
    .info-row{display:flex;flex-wrap:wrap;gap:30px;margin-bottom:20px;}
    .info-item h4{margin:0 0 6px;font-size:13px;color:#888;font-weight:500;}
    .info-item p{margin:0;font-size:15px;}
    .msg-box{background:#f8f9fa;border-radius:14px;padding:18px 20px;line-height:2;white-space:pre-wrap;}
    .file-box{margin-top:20px;padding:20px;background:#fff5e6;border-radius:12px;color:#8a5a00;font-size:13px;}
    .media-card a.download{color:#335f8a;text-decoration:none;font-weight:600;}
    .pdf-icon{font-size:60px;display:block;margin-bottom:10px;}
</style>
</head>
<body>

<div class="panel">

<?php include "../includes/sidebar.php"; ?>

<div class="main">

<?php include "../includes/topbar.php"; ?>

<div class="content">

<a class="back-link" href="index.php">← بازگشت به لیست درخواست‌ها</a>

<h1>درخواست بیمار</h1>

<div class="info-box">

    <div class="info-row">
        <div class="info-item">
            <h4>نام و نام خانوادگی</h4>
            <p><?= htmlspecialchars($request['first_name'] . ' ' . $request['last_name']) ?></p>
        </div>
        <div class="info-item">
            <h4>شماره تلفن</h4>
            <p><a href="tel:<?= htmlspecialchars($request['phone']) ?>"><?= htmlspecialchars($request['phone']) ?></a></p>
        </div>
        <div class="info-item">
            <h4>ایمیل</h4>
            <p><?= $request['email'] ? htmlspecialchars($request['email']) : 'ثبت نشده' ?></p>
        </div>
        <div class="info-item">
            <h4>تاریخ ثبت</h4>
            <p><?= htmlspecialchars($request['created_at']) ?></p>
        </div>
        <div class="info-item">
            <h4>منبع فرم</h4>
            <p><?= htmlspecialchars($request['source_page'] ?: '—') ?></p>
        </div>
    </div>

    <div class="info-item" style="margin-bottom:10px;">
        <h4>شرح مشکل بیمار</h4>
    </div>
    <div class="msg-box"><?= nl2br(htmlspecialchars($request['message'])) ?></div>

</div>

<h2 style="margin-top:35px;">تصاویر و فایل‌های ارسالی بیمار</h2>

<?php if (count($files) === 0): ?>
    <div class="file-box">بیمار هیچ تصویر یا فایلی ضمیمه نکرده است.</div>
<?php else: ?>
    <div class="media-grid">
        <?php foreach ($files as $f):
            $isPdf = ($f['file_type'] === 'application/pdf');
            $src = "../uploads/files/" . $f['filename'];
        ?>
        <div class="media-card">
            <?php if ($isPdf): ?>
                <span class="pdf-icon">📄</span>
            <?php else: ?>
                <a href="<?= htmlspecialchars($src) ?>" target="_blank" rel="noopener noreferrer">
                    <img src="<?= htmlspecialchars($src) ?>" alt="فایل ارسالی بیمار">
                </a>
            <?php endif; ?>
            <p><?= htmlspecialchars($f['original_name'] ?: $f['filename']) ?></p>
            <a class="download" href="<?= htmlspecialchars($src) ?>" target="_blank" rel="noopener noreferrer">
                مشاهده / دانلود
            </a>
        </div>
        <?php endforeach; ?>
    </div>
<?php endif; ?>

</div>

</div>

</div>

</body>
</html>
