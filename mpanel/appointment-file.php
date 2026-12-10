<?php
session_start();
require_once __DIR__ . '/includes/database.php';
if(empty($_SESSION['admin'])){http_response_code(401);exit('Unauthorized');}
$action=$_GET['action']??'';$id=(int)($_GET['id']??0);
if($action==='appointment'&&$id>0){$q=$pdo->prepare("SELECT stored_name,original_name,file_type FROM appointment_attachments WHERE id=?");$q->execute([$id]);$file=$q->fetch(PDO::FETCH_ASSOC);if(!$file){http_response_code(404);exit('File not found');}$root=__DIR__.'/mpanel/uploads/appointments/';$path=$root.basename($file['stored_name']);if(!is_file($path)){http_response_code(404);exit('File missing');}header('X-Content-Type-Options: nosniff');header('Content-Type: '.$file['file_type']);header('Content-Length: '.filesize($path));header('Content-Disposition: attachment; filename="'.rawurlencode($file['original_name']).'"');readfile($path);exit;}
http_response_code(400);exit('Invalid request');
