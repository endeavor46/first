<?php

include "../includes/config.php";
include "../database.php";

if(!isset($_SESSION['admin'])){
    header("Location: ../login.php");
    exit();
}

$id = isset($_POST['id']) ? (int)$_POST['id'] : (isset($_GET['id']) ? (int)$_GET['id'] : 0);
$status = "error";

if ($id > 0) {
    try {
        $stmt = $pdo->prepare("SELECT filename FROM patient_request_files WHERE request_id = :id");
        $stmt->execute([":id" => $id]);
        $files = $stmt->fetchAll(PDO::FETCH_COLUMN);

        $pdo->prepare("DELETE FROM patient_request_files WHERE request_id = :id")->execute([":id" => $id]);
        $pdo->prepare("DELETE FROM patient_requests WHERE id = :id")->execute([":id" => $id]);

        foreach ($files as $filename) {
            $path = __DIR__ . "/../uploads/files/" . basename($filename);
            if (is_file($path)) {
                @unlink($path);
            }
        }
        $status = "deleted";
    } catch (Exception $e) {
        $status = "error";
    }
}

header("Location: index.php?status=" . $status);
exit();
