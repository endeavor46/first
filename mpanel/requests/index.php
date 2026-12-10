<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){
    header("Location: ../login.php");
    exit();
}

$pdo->exec("
    CREATE TABLE IF NOT EXISTS patient_requests (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        phone VARCHAR(30) NOT NULL,
        email VARCHAR(150) DEFAULT NULL,
        message TEXT NOT NULL,
        source_page VARCHAR(150) DEFAULT NULL,
        ip_address VARCHAR(45) DEFAULT NULL,
        is_read TINYINT(1) NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL,
        INDEX (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");

$pdo->exec("
    CREATE TABLE IF NOT EXISTS patient_request_files (
        id INT AUTO_INCREMENT PRIMARY KEY,
        request_id INT NOT NULL,
        filename VARCHAR(255) NOT NULL,
        original_name VARCHAR(255) DEFAULT NULL,
        file_type VARCHAR(100) DEFAULT NULL,
        uploaded_at DATETIME NOT NULL,
        INDEX (request_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
");

$requests = $pdo->query("
    SELECT r.*,
           (SELECT COUNT(*) FROM patient_request_files f WHERE f.request_id = r.id) AS file_count
    FROM patient_requests r
    ORDER BY r.id DESC
")->fetchAll(PDO::FETCH_ASSOC);

$unread_count = (int) $pdo->query("SELECT COUNT(*) FROM patient_requests WHERE is_read = 0")->fetchColumn();

?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<title>درخواست بیماران | پنل مدیریت آرنگ</title>
<link rel="stylesheet" href="../css/style.css">
<style>
    .stat-note{color:#888;font-size:13px;margin-top:-10px;margin-bottom:25px;}
    .mini-table{margin-top:10px;overflow-x:auto;}
    .mini-table table{min-width:700px;}
    .badge-unread{background:#c0392b;color:#fff;padding:3px 12px;border-radius:20px;font-size:12px;white-space:nowrap;}
    .badge-read{background:#eee;color:#666;padding:3px 12px;border-radius:20px;font-size:12px;white-space:nowrap;}
    .view-link{background:#335f8a;color:#fff !important;padding:6px 14px;border-radius:10px;font-size:13px;text-decoration:none;white-space:nowrap;}
    .del-link{color:#c0392b !important;font-size:13px;text-decoration:none;white-space:nowrap;margin-inline-start:10px;}
    .msg-preview{max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-block;}
    tr.unread-row{background:#fff7f5;}
</style>
</head>
<body>

<div class="panel">

<?php include "../includes/sidebar.php"; ?>

<div class="main">

<?php include "../includes/topbar.php"; ?>

<div class="content">

<h1>درخواست بیماران</h1>
<?php if (($_GET['status'] ?? '') === 'deleted'): ?>
    <div class="success">درخواست با موفقیت حذف شد.</div>
<?php elseif (($_GET['status'] ?? '') === 'error'): ?>
    <div class="error">حذف انجام نشد، دوباره تلاش کنید.</div>
<?php endif; ?>
<p class="stat-note">
    این لیست از فرم‌های «صفحه اصلی» و «تماس با ما» به‌صورت خودکار پر می‌شود.
    <?php if ($unread_count > 0): ?>
        (<span class="badge-unread"><?= $unread_count ?> خوانده‌نشده</span>)
    <?php endif; ?>
</p>

<div class="table-box mini-table">
    <table>
        <tr>
            <th>تاریخ</th>
            <th>نام</th>
            <th>تلفن</th>
            <th>ایمیل</th>
            <th>شرح مشکل</th>
            <th>فایل</th>
            <th>منبع</th>
            <th>وضعیت</th>
            <th></th>
        </tr>
        <?php foreach ($requests as $r): ?>
        <tr class="<?= $r['is_read'] ? '' : 'unread-row' ?>">
            <td><?= htmlspecialchars($r['created_at']) ?></td>
            <td><?= htmlspecialchars($r['first_name'] . ' ' . $r['last_name']) ?></td>
            <td><a href="tel:<?= htmlspecialchars($r['phone']) ?>"><?= htmlspecialchars($r['phone']) ?></a></td>
            <td><?= $r['email'] ? htmlspecialchars($r['email']) : '—' ?></td>
            <td><span class="msg-preview"><?= htmlspecialchars($r['message']) ?></span></td>
            <td><?= (int)$r['file_count'] ?></td>
            <td><?= htmlspecialchars($r['source_page'] ?: '—') ?></td>
            <td><?= $r['is_read'] ? '<span class="badge-read">خوانده‌شده</span>' : '<span class="badge-unread">جدید</span>' ?></td>
            <td>
                <a class="view-link" href="view.php?id=<?= (int)$r['id'] ?>">مشاهده</a>
                <form method="POST" action="delete.php" style="display:inline" onsubmit="return confirm('این درخواست حذف شود؟')">
                    <input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
                    <button type="submit" class="del-link" style="background:none;border:none;cursor:pointer;font-family:inherit;">🗑 حذف</button>
                </form>
            </td>
        </tr>
        <?php endforeach; ?>
        <?php if (count($requests) === 0): ?>
        <tr><td colspan="9">هنوز درخواستی از بیماران ثبت نشده</td></tr>
        <?php endif; ?>
    </table>
</div>

</div>

</div>

</div>

</body>
</html>
