<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");
    exit();

}

$sql = "

SELECT 

articles.*,

categories.name AS category_name

FROM articles

LEFT JOIN categories

ON articles.category_id = categories.id

ORDER BY articles.id DESC

";

$stmt = $pdo->prepare($sql);

$stmt->execute();

$articles = $stmt->fetchAll(PDO::FETCH_ASSOC);

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
مدیریت مقالات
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
مدیریت مقالات
</h1>

<a href="add.php" class="add-btn">

+ افزودن مقاله جدید

</a>

<div class="table-box">

<table>

<tr>

<th>
تصاویر
</th>

<th>
عنوان
</th>

<th>
دسته بندی
</th>

<th>
تاریخ
</th>

<th>
عملیات
</th>

</tr>

<?php foreach($articles as $article){ ?>

<tr>

<td>

<?php

$stmtImages = $pdo->prepare("

SELECT image

FROM article_images

WHERE article_id = ?

ORDER BY id ASC

");

$stmtImages->execute([

    $article['id']

]);

$articleImages = $stmtImages->fetchAll(PDO::FETCH_ASSOC);

?>

<?php if(count($articleImages)>0){ ?>

<div class="article-gallery">

<?php foreach($articleImages as $img){ ?>

<img

src="../uploads/articles/<?= $img['image']; ?>"

width="80"

height="80"

style="
object-fit:cover;
border-radius:12px;
margin:3px;
"

>

<?php } ?>

</div>

<?php }else{ ?>

<span>
بدون تصویر
</span>

<?php } ?>

</td>

<td>

<?= htmlspecialchars($article['title']); ?>

</td>

<td>

<?= $article['category_name'] ?? 'بدون دسته'; ?>

</td>

<td>

<?= $article['created_at']; ?>

</td>

<td>

<a href="edit.php?id=<?= $article['id']; ?>">

✏️ ویرایش

</a>

<br><br>

<a 

href="delete.php?id=<?= $article['id']; ?>"

onclick="return confirm('آیا مطمئن هستید؟')"

>

🗑 حذف

</a>

</td>

</tr>

<?php } ?>

<?php if(count($articles)==0){ ?>

<tr>

<td colspan="5">

هنوز مقاله‌ای ثبت نشده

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