<?php
session_start();
require_once __DIR__ . '/includes/database.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out(array $body, int $status = 200): void { http_response_code($status); echo json_encode($body, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES); exit; }
function clean(string $value, int $max = 500): string { $value = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $value) ?? ''); return mb_substr($value, 0, $max); }
function digits(string $value): string { $fa=['۰'=>'0','۱'=>'1','۲'=>'2','۳'=>'3','۴'=>'4','۵'=>'5','۶'=>'6','۷'=>'7','۸'=>'8','۹'=>'9','٠'=>'0','١'=>'1','٢'=>'2','٣'=>'3','٤'=>'4','٥'=>'5','٦'=>'6','٧'=>'7','٨'=>'8','٩'=>'9']; return preg_replace('/\D+/', '', strtr($value,$fa)) ?? ''; }

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

$dbReady = ensure_integrated_schema($pdo);

if ($method === 'GET' && $action === 'services') {
  $rows = $pdo->query("SELECT id,name_fa,name_en,duration_minutes,description_fa,description_en,active FROM appointment_services WHERE active=1 ORDER BY sort_order,id")->fetchAll(PDO::FETCH_ASSOC);
  out(['ok'=>true,'services'=>$rows]);
}

if ($method === 'GET' && $action === 'slots') {
  $day = clean((string)($_GET['date'] ?? ''), 10);
  $serviceId = (int)($_GET['service_id'] ?? 0);
  if (!preg_match('/^\d{4}-\d{2}-\d{2}$/',$day) || !$serviceId) out(['ok'=>true,'slots'=>[]]);
  $today = date('Y-m-d');
  if ($day < $today) out(['ok'=>true,'slots'=>[]]);
  $service = $pdo->prepare("SELECT duration_minutes FROM appointment_services WHERE id=? AND active=1");
  $service->execute([$serviceId]); $duration = (int)$service->fetchColumn();
  if (!$duration) out(['ok'=>true,'slots'=>[]]);
  $weekday = (int)date('w', strtotime($day));
  $config = $pdo->prepare("SELECT open_from,open_to,slot_minutes,break_from,break_to,enabled FROM appointment_schedule WHERE weekday=?");
  $config->execute([$weekday]); $schedule = $config->fetch(PDO::FETCH_ASSOC);
  if (!$schedule || (int)$schedule['enabled'] !== 1) out(['ok'=>true,'slots'=>[]]);
  $closed = $pdo->prepare("SELECT 1 FROM appointment_closed_dates WHERE date_from<=? AND date_to>=?");
  $closed->execute([$day,$day]); if ($closed->fetchColumn()) out(['ok'=>true,'slots'=>[]]);

  $slots=[]; $from=strtotime($day.' '.$schedule['open_from']); $to=strtotime($day.' '.$schedule['open_to']);
  $step=(int)$schedule['slot_minutes']; $breakFrom=$schedule['break_from']?strtotime($day.' '.$schedule['break_from']):null; $breakTo=$schedule['break_to']?strtotime($day.' '.$schedule['break_to']):null;
  $booked=$pdo->prepare("SELECT start_time,end_time FROM appointments WHERE appointment_date=? AND status NOT IN ('cancelled','rejected')"); $booked->execute([$day]); $busy=$booked->fetchAll(PDO::FETCH_ASSOC);
  for($cursor=$from;$cursor+$duration*60<=$to;$cursor+=max(5,$step)*60){
    $end=$cursor+$duration*60; $time=date('H:i',$cursor);
    if ($day===$today && $cursor<=time()) continue;
    if ($breakFrom && $breakTo && $cursor<$breakTo && $end>$breakFrom) continue;
    $taken=false;
    foreach($busy as $item){$bfrom=strtotime($day.' '.$item['start_time']);$bto=strtotime($day.' '.$item['end_time']);if($cursor<$bto && $end>$bfrom){$taken=true;break;}}
    $pdoCheck=$pdo->prepare("SELECT 1 FROM appointment_closed_slots WHERE appointment_date=? AND slot_time=?");$pdoCheck->execute([$day,$time]);if($pdoCheck->fetchColumn())$taken=true;
    if(!$taken)$slots[]=date('H:i',$cursor);
  }
  out(['ok'=>true,'slots'=>$slots]);
}

if ($method === 'POST' && $action === 'create') {
  $body = json_decode((string)file_get_contents('php://input'), true);
  if (!is_array($body) || ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'fetch') out(['ok'=>false,'error'=>'درخواست نامعتبر است.'],403);
  $serviceId=(int)($body['service_id']??0); $date=clean((string)($body['date']??''),10); $time=clean((string)($body['time']??''),5); $name=clean((string)($body['name']??''),100); $phone=digits((string)($body['phone']??'')); $message=clean((string)($body['message']??''),1500); $email=clean((string)($body['email']??''),150);
  if (!$serviceId || !preg_match('/^\d{4}-\d{2}-\d{2}$/',$date) || !preg_match('/^\d{2}:\d{2}$/',$time) || mb_strlen($name)<2 || strlen($phone)<8) out(['ok'=>false,'error'=>'اطلاعات واردشده کامل یا معتبر نیست.'],422);
  $svc=$pdo->prepare("SELECT duration_minutes FROM appointment_services WHERE id=? AND active=1");$svc->execute([$serviceId]);$duration=(int)$svc->fetchColumn();if(!$duration)out(['ok'=>false,'error'=>'خدمت انتخاب‌شده معتبر نیست.'],422);
  $start=strtotime($date.' '.$time);$end=$start+$duration*60; if($start<time())out(['ok'=>false,'error'=>'این زمان گذشته است.'],409);
  $busy=$pdo->prepare("SELECT start_time,end_time FROM appointments WHERE appointment_date=? AND status NOT IN ('cancelled','rejected')");$busy->execute([$date]);foreach($busy->fetchAll(PDO::FETCH_ASSOC) as $b){$bs=strtotime($date.' '.$b['start_time']);$be=strtotime($date.' '.$b['end_time']);if($start<$be && $end>$bs)out(['ok'=>false,'error'=>'این زمان همین حالا رزرو شد؛ زمان دیگری انتخاب کنید.'],409);}

  $token=bin2hex(random_bytes(24));
  $pdo->beginTransaction();
  $stmt=$pdo->prepare("INSERT INTO appointments (service_id,patient_name,phone,email,appointment_date,start_time,end_time,status,message,public_token,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,NOW())");
  $stmt->execute([$serviceId,$name,$phone,$email,$date,date('H:i',$start),date('H:i',$end),'pending',$message,hash('sha256',$token)]);
  $appointmentId=(int)$pdo->lastInsertId();
  $pdo->commit();
  out(['ok'=>true,'appointment_id'=>$appointmentId,'token'=>$token]);
}

out(['ok'=>false,'error'=>'عملیات ناشناخته است.'],404);
