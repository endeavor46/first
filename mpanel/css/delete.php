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

$sql = "SELECT * FROM media WHERE id = ?";

$stmt = $pdo->prepare($sql);

$stmt->execute([$id]);

$image = $stmt->fetch(PDO::FETCH_ASSOC);

if($image){

    $filePath = "../uploads/images/" . $image['filename'];

    if(file_exists($filePath)){

        unlink($filePath);

    }

    $sql = "DELETE FROM media WHERE id = ?";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([$id]);

}

header("Location: index.php");

exit();

?>