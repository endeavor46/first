<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){

    header("Location: ../login.php");

    exit();

}

if(isset($_GET['id'])){

    $id = $_GET['id'];

    $sql = "DELETE FROM categories WHERE id = ?";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([$id]);

}

header("Location: index.php");

exit();

?>