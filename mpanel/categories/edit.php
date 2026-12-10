<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");

    exit();

}

if(!isset($_GET['id'])){

    header("Location: index.php");

    exit();

}

$id = $_GET['id'];

$sql = "SELECT * FROM categories WHERE id = ?";

$stmt = $pdo->prepare($sql);

$stmt->execute([$id]);

$category = $stmt->fetch(PDO::FETCH_ASSOC);

if(!$category){

    header("Location: index.php");

    exit();

}

$message = "";

if(isset($_POST['update'])){

    $name = $_POST['name'];

    $slug = strtolower(str_replace(" ","-",$name));

    $sql = "

    UPDATE categories

    SET

    name = ?,

    slug = ?

    WHERE id = ?

    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([

        $name,

        $slug,

        $id

    ]);

    $message = "✅ دسته بندی ویرایش شد";

    $category['name'] = $name;

    $category['slug'] = $slug;

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
ویرایش دسته بندی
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
ویرایش دسته بندی
</h1>

<?php if($message){ ?>

<div class="success">

<?= $message ?>

</div>

<?php } ?>

<form method="POST" class="article-form">

<label>

نام دسته بندی

</label>

<input

type="text"

name="name"

value="<?= $category['name']; ?>"

required

>

<label>

نامک (Slug)

</label>

<input

type="text"

value="<?= $category['slug']; ?>"

disabled

>

<button name="update">

ذخیره تغییرات

</button>

</form>

</div>

</div>

</div>

</body>

</html>