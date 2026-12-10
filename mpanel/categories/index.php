<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");

    exit();

}

$sql = "SELECT * FROM categories ORDER BY id DESC";

$stmt = $pdo->prepare($sql);

$stmt->execute();

$categories = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
دسته بندی ها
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
مدیریت دسته بندی ها
</h1>

<a href="add.php" class="add-btn">

+ افزودن دسته بندی

</a>

<div class="table-box">

<table>

<tr>

<th>
شناسه
</th>

<th>
نام دسته
</th>

<th>
نامک
</th>

<th>
عملیات
</th>

</tr>

<?php foreach($categories as $category){ ?>

<tr>

<td>

<?= $category['id']; ?>

</td>

<td>

<?= $category['name']; ?>

</td>

<td>

<?= $category['slug']; ?>

</td>

<td>

<a href="edit.php?id=<?= $category['id']; ?>">

✏️ ویرایش

</a>

|

<a 

href="delete.php?id=<?= $category['id']; ?>"

onclick="return confirm('حذف شود؟')"

>

🗑 حذف

</a>

</td>

</tr>

<?php } ?>

</table>

</div>

</div>

</div>

</div>

</body>

</html>