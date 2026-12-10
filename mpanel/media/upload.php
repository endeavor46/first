<?php

include "../includes/config.php";
include "../database.php";

error_reporting(E_ALL);
ini_set('display_errors', 1);

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");
    exit();

}

$message = "";

if(isset($_POST['upload'])){

    if(isset($_FILES['image'])){

        $file = $_FILES['image'];

        if($file['error'] !== 0){

            $message = "❌ خطای آپلود فایل: " . $file['error'];

        }else{

            $allowedTypes = [

                "image/jpeg",
                "image/png",
                "image/webp"

            ];

            if(!in_array($file['type'], $allowedTypes)){

                $message = "❌ فقط تصاویر JPG ، PNG و WEBP مجاز هستند";

            }else{

                $fileName = time() . "_" . basename($file['name']);

                $folder = "../uploads/images/";

                $uploadPath = $folder . $fileName;

                if(!is_dir($folder)){

                    mkdir($folder,0777,true);

                }

                if(move_uploaded_file($file['tmp_name'], $uploadPath)){

                    try {

                        $sql = "

                        INSERT INTO media

                        (filename)

                        VALUES

                        (?)

                        ";

                        $stmt = $pdo->prepare($sql);

                        $stmt->execute([

                            $fileName

                        ]);

                        $message = "✅ تصویر با موفقیت آپلود شد";

                    }catch(PDOException $e){

                        $message = "❌ خطای دیتابیس: " . $e->getMessage();

                    }

                }else{

                    $message = "❌ فایل در پوشه uploads ذخیره نشد";

                }

            }

        }

    }else{

        $message = "❌ هیچ فایلی انتخاب نشده";

    }

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<title>
آپلود رسانه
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
آپلود تصویر جدید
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

انتخاب تصویر

</label>

<input

type="file"

name="image"

accept="image/*"

required

>

<button name="upload">

آپلود تصویر

</button>

</form>

</div>

</div>

</div>

</body>

</html>