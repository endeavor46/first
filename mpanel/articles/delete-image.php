<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");
    exit();

}

if(!isset($_GET['id']) || !isset($_GET['article'])){

    header("Location:index.php");
    exit();

}

$imageId = $_GET['id'];

$articleId = $_GET['article'];

$stmt = $pdo->prepare("

SELECT image

FROM article_images

WHERE id=?

");

$stmt->execute([$imageId]);

$image = $stmt->fetch(PDO::FETCH_ASSOC);

if($image){

    $file = "../uploads/articles/" . $image['image'];

    if(file_exists($file)){

        unlink($file);

    }

    $stmt = $pdo->prepare("

    DELETE FROM article_images

    WHERE id=?

    ");

    $stmt->execute([$imageId]);

}

header("Location: edit.php?id=".$articleId);

exit();

?>