<?php

include "includes/config.php";
include "database.php";

if(!isset($_SESSION['admin'])){

    header("Location: login.php");

    exit();

}

$sql = "SELECT COUNT(*) FROM articles";

$stmt = $pdo->prepare($sql);

$stmt->execute();

$article_count = $stmt->fetchColumn();

$sql = "SELECT COUNT(*) FROM media";

$stmt = $pdo->prepare($sql);

$stmt->execute();

$media_count = $stmt->fetchColumn();

try {

    $sql = "SELECT COUNT(*) FROM patient_requests";

    $stmt = $pdo->prepare($sql);

    $stmt->execute();

    $request_count = $stmt->fetchColumn();

} catch (Exception $e) {

    $request_count = 0;

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>پنل مدیریت آرنگ</title>

<link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="panel">

<?php include "includes/sidebar.php"; ?>

<div class="main">

<?php include "includes/topbar.php"; ?>

<div class="content">

<h1>
داشبورد
</h1>

<div class="cards">

<div class="card">

<h3>
مقالات
</h3>

<strong>

<?= $article_count ?>

</strong>

</div>

<div class="card">

<h3>
درخواست ها
</h3>

<strong>

<?= $request_count ?>

</strong>

</div>

<div class="card">

<h3>
تصاویر
</h3>

<strong>

<?= $media_count ?>

</strong>

</div>

</div>

</div>

</div>

</div>

</body>

</html>