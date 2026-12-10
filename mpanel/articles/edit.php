<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");
    exit();

}

if(!isset($_GET['id'])){

    header("Location:index.php");
    exit();

}

$id = $_GET['id'];

$stmt = $pdo->prepare(

    "SELECT * FROM articles WHERE id=?"

);

$stmt->execute([$id]);

$article = $stmt->fetch(PDO::FETCH_ASSOC);

if(!$article){

    echo "مقاله پیدا نشد";
    exit();

}

$stmtImages = $pdo->prepare(

    "SELECT * FROM article_images WHERE article_id=? ORDER BY id ASC"

);

$stmtImages->execute([$id]);

$images = $stmtImages->fetchAll(PDO::FETCH_ASSOC);

$categories = $pdo->query(

    "SELECT * FROM categories ORDER BY id DESC"

)->fetchAll(PDO::FETCH_ASSOC);

$message = "";

if(isset($_POST['update'])){

    $title = $_POST['title'];

    $category_id = $_POST['category_id'];

    $content = $_POST['content'];

    $seo_title = $_POST['seo_title'];

    $seo_description = $_POST['seo_description'];

    $stmt = $pdo->prepare("

    UPDATE articles SET

    title=?,

    category_id=?,

    content=?,

    seo_title=?,

    seo_description=?

    WHERE id=?

    ");

    $stmt->execute([

        $title,

        $category_id,

        $content,

        $seo_title,

        $seo_description,

        $id

    ]);

    if(isset($_FILES['images'])){

        foreach($_FILES['images']['name'] as $key=>$name){

            if($name == ""){

                continue;

            }

            $newName = time() . "_" . $key . "_" . basename($name);

            $uploadPath = "../uploads/articles/" . $newName;

            if(move_uploaded_file(

                $_FILES['images']['tmp_name'][$key],

                $uploadPath

            )){

                $stmtImage = $pdo->prepare("

                INSERT INTO article_images

                (

                    article_id,

                    image

                )

                VALUES

                (?,?)

                ");

                $stmtImage->execute([

                    $id,

                    $newName

                ]);

            }

        }

    }

    $stmtFirst = $pdo->prepare("

    SELECT image

    FROM article_images

    WHERE article_id=?

    ORDER BY id ASC

    LIMIT 1

    ");

    $stmtFirst->execute([$id]);

    $firstImage = $stmtFirst->fetch(PDO::FETCH_ASSOC);

    if($firstImage){

        $stmt = $pdo->prepare("

        UPDATE articles

        SET image=?

        WHERE id=?

        ");

        $stmt->execute([

            $firstImage['image'],

            $id

        ]);

    }

    $message = "✅ تغییرات با موفقیت ذخیره شد";

    $stmt = $pdo->prepare(

        "SELECT * FROM articles WHERE id=?"

    );

    $stmt->execute([$id]);

    $article = $stmt->fetch(PDO::FETCH_ASSOC);

    $stmtImages = $pdo->prepare(

        "SELECT * FROM article_images WHERE article_id=? ORDER BY id ASC"

    );

    $stmtImages->execute([$id]);

    $images = $stmtImages->fetchAll(PDO::FETCH_ASSOC);

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>

ویرایش مقاله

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

ویرایش مقاله

</h1>

<?php if($message){ ?>

<div class="success">

<?= $message ?>

</div>

<?php } ?>

<form

method="POST"

enctype="multipart/form-data"

class="article-form">

<label>

عنوان مقاله

</label>

<input

type="text"

name="title"

value="<?= $article['title']; ?>"

required

>

<label>

دسته بندی

</label>

<select name="category_id" required>

<option value="">

انتخاب دسته بندی

</option>

<?php foreach($categories as $cat){ ?>

<option

value="<?= $cat['id']; ?>"

<?= ($article['category_id']==$cat['id'])?'selected':''; ?>

>

<?= $cat['name']; ?>

</option>

<?php } ?>

</select>

<label>

متن مقاله

</label>

<textarea

name="content"

rows="10"

><?= $article['content']; ?></textarea>

<label>

عنوان سئو

</label>

<input

type="text"

name="seo_title"

value="<?= $article['seo_title']; ?>"

>

<label>

توضیحات سئو

</label>

<textarea

name="seo_description"

rows="4"

><?= $article['seo_description']; ?></textarea>

<hr>

<h3>

تصاویر فعلی

</h3>

<div class="gallery-box">

<?php foreach($images as $img){ ?>

<div class="gallery-item">

<img

src="../uploads/articles/<?= $img['image']; ?>"

width="150"

height="150"

style="object-fit:cover;border-radius:12px;"

>

<br>

<a

href="delete-image.php?id=<?= $img['id']; ?>&article=<?= $article['id']; ?>"

onclick="return confirm('آیا تصویر حذف شود؟')"

class="delete-image"

>

🗑 حذف تصویر

</a>

</div>

<?php } ?>

</div>

<label>

افزودن تصاویر جدید

</label>

<input

type="file"

name="images[]"

multiple

accept="image/*"

>

<br><br>

<button name="update">

ذخیره تغییرات

</button>

</form>

</div>

</div>

</div>

</body>

</html>