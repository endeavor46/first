<?php
session_start();
require_once __DIR__ . '/database.php';
header('Content-Type: application/json; charset=utf-8');
function out(array $body,int $status=200){http_response_code($status);echo json_encode($body,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);exit;} 
if(empty($_SESSION['admin']))out(['ok'=>false,'error'=>'ابتدا وارد پنل شوید.'],401);
ensure_integrated_schema($pdo);
$action=$_GET['action']??'';$method=$_SERVER['REQUEST_METHOD']??'GET';
if($method==='GET'&&$action==='dashboard'){
 $appointments=(int)$pdo->query("SELECT COUNT(*) FROM appointments")->fetchColumn(); $pending=(int)$pdo->query("SELECT COUNT(*) FROM appointments WHERE status='pending'")->fetchColumn(); $today=(int)$pdo->query("SELECT COUNT(*) FROM appointments WHERE appointment_date=CURDATE()")->fetchColumn(); $requests=(int)$pdo->query("SELECT COUNT(*) FROM patient_requests")->fetchColumn();
 $recent=$pdo->query("SELECT a.*,s.name_fa service_name FROM appointments a LEFT JOIN appointment_services s ON s.id=a.service_id ORDER BY a.created_at DESC LIMIT 8")->fetchAll(PDO::FETCH_ASSOC);
 out(['ok'=>true,'stats'=>['appointments'=>$appointments,'pending'=>$pending,'today'=>$today,'requests'=>$requests],'appointments'=>$recent]);
}
if($method==='GET'&&$action==='appointments'){out(['ok'=>true,'appointments'=>$pdo->query("SELECT a.*,s.name_fa service_name FROM appointments a LEFT JOIN appointment_services s ON s.id=a.service_id ORDER BY a.appointment_date DESC,a.start_time DESC")->fetchAll(PDO::FETCH_ASSOC),'services'=>$pdo->query("SELECT id,name_fa,name_en,duration_minutes,active FROM appointment_services ORDER BY sort_order,id")->fetchAll(PDO::FETCH_ASSOC)]);}
if($method==='POST'&&$action==='set_status'){$body=json_decode(file_get_contents('php://input'),true);$id=(int)($body['id']??0);$status=(string)($body['status']??'');if(!in_array($status,['pending','confirmed','done','cancelled','rejected'],true)||$id<1)out(['ok'=>false,'error'=>'اطلاعات نامعتبر است.'],422);$q=$pdo->prepare("UPDATE appointments SET status=? WHERE id=?");$q->execute([$status,$id]);out(['ok'=>true]);}
if($method==='POST'&&$action==='delete_appointment'){$body=json_decode(file_get_contents('php://input'),true);$id=(int)($body['id']??0);$pdo->prepare("DELETE FROM appointment_attachments WHERE appointment_id=?")->execute([$id]);$pdo->prepare("DELETE FROM appointments WHERE id=?")->execute([$id]);out(['ok'=>true]);}
if($method==='POST'&&$action==='save_service'){$body=json_decode(file_get_contents('php://input'),true);$id=(int)($body['id']??0);$fa=trim((string)($body['name_fa']??''));$en=trim((string)($body['name_en']??''));$dur=(int)($body['duration']??30);$active=!empty($body['active'])?1:0;if(mb_strlen($fa)<2||$dur<5)out(['ok'=>false,'error'=>'نام یا مدت خدمت معتبر نیست.'],422);if($id){$q=$pdo->prepare("UPDATE appointment_services SET name_fa=?,name_en=?,duration_minutes=?,active=? WHERE id=?");$q->execute([$fa,$en,$dur,$active,$id]);}else{$q=$pdo->prepare("INSERT INTO appointment_services(name_fa,name_en,duration_minutes,description_fa,description_en,active,sort_order) VALUES (?,?,?,?,?,?,(SELECT COALESCE(MAX(x.sort_order),0)+1 FROM appointment_services x))");$q->execute([$fa,$en,$dur,'','',$active]);}out(['ok'=>true]);}
if($method==='GET'&&$action==='requests'){out(['ok'=>true,'requests'=>$pdo->query("SELECT r.*, (SELECT COUNT(*) FROM patient_request_files f WHERE f.request_id=r.id) attachment_count FROM patient_requests r ORDER BY r.created_at DESC")->fetchAll(PDO::FETCH_ASSOC)]);}
if($method==='GET'&&$action==='attachments'){$id=(int)($_GET['appointment_id']??0);$q=$pdo->prepare("SELECT * FROM appointment_attachments WHERE appointment_id=? ORDER BY id");$q->execute([$id]);out(['ok'=>true,'attachments'=>$q->fetchAll(PDO::FETCH_ASSOC)]);}
out(['ok'=>false,'error'=>'عملیات ناشناخته است.'],404);
