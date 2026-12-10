<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");
    exit();

}

$categories = $pdo->query(
    "SELECT * FROM categories ORDER BY id DESC"
)->fetchAll(PDO::FETCH_ASSOC);

$message = "";

if(isset($_POST['save'])){

    $title = $_POST['title'];

    $category_id = $_POST['category_id'];

    $content = $_POST['content'];

    $seo_title = $_POST['seo_title'];

    $seo_description = $_POST['seo_description'];

    $slug = strtolower(str_replace(" ","-",$title));

   $imageName = "";
$uploadedImages = [];

if(isset($_FILES['images']) && !empty($_FILES['images']['name'][0])){

    foreach($_FILES['images']['name'] as $key => $name){

        if($_FILES['images']['error'][$key] != UPLOAD_ERR_OK){
            continue;
        }

        $type = mime_content_type($_FILES['images']['tmp_name'][$key]);

        $allowed = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
        ];

        if(!in_array($type,$allowed)){
            continue;
        }

        $extension = pathinfo($name, PATHINFO_EXTENSION);

        $newName = uniqid("article_",true).".".$extension;

        $uploadPath = "../uploads/articles/".$newName;

        if(move_uploaded_file($_FILES['images']['tmp_name'][$key],$uploadPath)){

            $uploadedImages[] = $newName;

        }

    }

}

if(count($uploadedImages)>0){

    $imageName = $uploadedImages[0];

}

if(count($uploadedImages) > 0){

    $imageName = $uploadedImages[0];

    }

    $sql = "

    INSERT INTO articles

    (

        title,
        slug,
        category_id,
        image,
        content,
        seo_title,
        seo_description

    )

    VALUES

    (

        ?,
        ?,
        ?,
        ?,
        ?,
        ?,
        ?

    )

    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([

        $title,

        $slug,

        $category_id,

        $imageName,

        $content,

        $seo_title,

        $seo_description

    ]);
$articleId = $pdo->lastInsertId();

foreach($uploadedImages as $img){

    $stmtImage = $pdo->prepare(

        "INSERT INTO article_images

        (article_id,image)

        VALUES

        (?,?)"

    );

    $stmtImage->execute([

        $articleId,

        $img

    ]);

}

    $message = "✅ مقاله با موفقیت ذخیره شد";

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
افزودن مقاله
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
افزودن مقاله جدید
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

<option value="<?= $cat['id']; ?>">

<?= $cat['name']; ?>

</option>

<?php } ?>

</select>

<label>
تصاویر مقاله
</label>

<input

type="file"

name="images[]"

accept="image/*"

multiple

>

<small>

می‌توانید چند تصویر را همزمان انتخاب کنید.

</small>

<label>
متن مقاله
</label>

<textarea

name="content"

rows="10"

required

></textarea>

<label>
عنوان سئو
</label>

<input

type="text"

name="seo_title"

>

<label>
توضیحات سئو
</label>

<textarea

name="seo_description"

rows="4"

></textarea>

<button name="save">

ذخیره مقاله

</button>

</form>

</div>

</div>

</div>

</body>

</html>