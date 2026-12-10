<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");
    exit();

}

$sql = "SELECT * FROM media ORDER BY id DESC";

$stmt = $pdo->prepare($sql);

$stmt->execute();

$images = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
رسانه ها
</title>

<link rel="stylesheet" href="../css/style.css">

</head>

<body>

<div class="panel">

<?php include "../includes/sidebar.php"; ?>

<div class="main">

<?php include "../includes/topbar.php"; ?>

<div class="content">

<h1>
مدیریت رسانه ها
</h1>

<a href="upload.php" class="add-btn">

+ آپلود تصویر جدید

</a>

<div class="media-grid">

<?php foreach($images as $image){ ?>

<div class="media-card">

<img

src="../uploads/images/<?= $image['filename']; ?>"

>

<p>

<?= $image['filename']; ?>

</p>

<a 

href="delete.php?id=<?= $image['id']; ?>"

onclick="return confirm('حذف شود؟')"

>

🗑 حذف

</a>

</div>

<?php } ?>

<?php if(count($images)==0){ ?>

<p>

هنوز تصویری آپلود نشده

</p>

<?php } ?>

</div>

</div>

</div>

</div>

</body>

</html>