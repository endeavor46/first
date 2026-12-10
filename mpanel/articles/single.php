<?php

include "../includes/database.php";

if(!isset($_GET['id'])){

    header("Location: index.php");

    exit();

}

$id = $_GET['id'];

$stmt = $pdo->prepare("

SELECT 

articles.*,

categories.name AS category_name

FROM articles

LEFT JOIN categories

ON articles.category_id = categories.id

WHERE articles.id = ?

");

$stmt->execute([$id]);

$article = $stmt->fetch(PDO::FETCH_ASSOC);

if(!$article){

    echo "مقاله پیدا نشد";

    exit();

}

$stmtImages = $pdo->prepare("

SELECT image

FROM article_images

WHERE article_id = ?

ORDER BY id ASC

");

$stmtImages->execute([$id]);

$images = $stmtImages->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>

<?= $article['title']; ?>

</title>

<link rel="stylesheet" href="articles.css">

</head>

<body>

<?php include "../includes/header.php"; ?>

<main class="single-page">

<article class="single-article">

<h1>

<?= $article['title']; ?>

</h1>

<div class="article-meta">

<p>

📂 دسته بندی:

<?= $article['category_name'] ?? 'بدون دسته'; ?>

</p>

<p>

📅 تاریخ انتشار:

<?= $article['created_at']; ?>

</p>

</div>

<div class="single-gallery">

<?php foreach($images as $img){ ?>

<div class="gallery-item">

<img

src="../mpanel/uploads/articles/<?= $img['image']; ?>"

alt="<?= $article['title']; ?>"

>

</div>

<?php } ?>

</div>

<div class="article-content">

<?= nl2br($article['content']); ?>

</div>

</article>

</main>

<?php include "../includes/footer.php"; ?>

<script src="../main.js"></script>

</body>

</html>