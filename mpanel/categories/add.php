<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");

    exit();

}

$message = "";

if(isset($_POST['save'])){

    $name = $_POST['name'];

    $slug = strtolower(str_replace(" ","-",$name));

    $sql = "

    INSERT INTO categories

    (
        name,
        slug
    )

    VALUES

    (
        ?,
        ?
    )

    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([

        $name,

        $slug

    ]);

    $message = "✅ دسته بندی با موفقیت اضافه شد";

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
افزودن دسته بندی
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
افزودن دسته بندی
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

placeholder="مثلا کفی طبی"

required

>

<button name="save">

ذخیره دسته بندی

</button>

</form>

</div>

</div>

</div>

</body>

</html>