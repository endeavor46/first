<?php
// The Translation API key must be configured as GOOGLE_CLOUD_TRANSLATE_KEY on the server.
// Never put the key in browser code or in the public repository.
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function tr_reply(array $data,int $status=200):void{http_response_code($status);echo json_encode($data,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);exit;}
if(($_SERVER['REQUEST_METHOD']??'GET')!=='POST')tr_reply(['ok'=>false,'error'=>'Method not allowed'],405);
$payload=json_decode((string)file_get_contents('php://input'),true);
if(!is_array($payload)||!in_array(($payload['target']??''),['en','fa'],true)||!is_array($payload['texts']??null))tr_reply(['ok'=>false,'error'=>'Invalid translation request'],400);
$now=time();$_SESSION['translate_hits']=array_values(array_filter($_SESSION['translate_hits']??[],fn($t)=>$t>$now-60));if(count($_SESSION['translate_hits'])>=45)tr_reply(['ok'=>false,'error'=>'Translation request limit reached. Try again shortly.'],429);$_SESSION['translate_hits'][]=$now;
$key=getenv('GOOGLE_CLOUD_TRANSLATE_KEY');if(!$key)tr_reply(['ok'=>false,'error'=>'Translation service is not configured. Set GOOGLE_CLOUD_TRANSLATE_KEY on the hosting server.'],503);
$texts=array_slice($payload['texts'],0,80);$clean=[];foreach($texts as$text){if(!is_string($text)||mb_strlen($text)>1200)tr_reply(['ok'=>false,'error'=>'A text segment is invalid or too long.'],422);$clean[]=$text;}
$cacheFile=__DIR__.'/../data/translation-cache.json';$cache=[];if(is_file($cacheFile)){$decoded=json_decode((string)file_get_contents($cacheFile),true);if(is_array($decoded))$cache=$decoded;}
$result=[];$missing=[];$map=[];$target=$payload['target'];foreach($clean as$i=>$text){$hash=hash('sha256',$target."\0".$text);if(isset($cache[$hash]))$result[$i]=$cache[$hash];else{$missing[]=$text;$map[]=['index'=>$i,'hash'=>$hash];}}
if($missing){$ch=curl_init('https://translation.googleapis.com/language/translate/v2?key='.rawurlencode($key));curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_RETURNTRANSFER=>true,CURLOPT_HTTPHEADER=>['Content-Type: application/json'],CURLOPT_POSTFIELDS=>json_encode(['q'=>$missing,'target'=>$target,'format'=>'text'],JSON_UNESCAPED_UNICODE),CURLOPT_CONNECTTIMEOUT=>8,CURLOPT_TIMEOUT=>25]);$raw=curl_exec($ch);$status=(int)curl_getinfo($ch,CURLINFO_HTTP_CODE);curl_close($ch);$response=json_decode((string)$raw,true);$translated=$response['data']['translations']??null;if($status<200||$status>=300||!is_array($translated)||count($translated)!==count($missing))tr_reply(['ok'=>false,'error'=>'Translation provider did not return a valid response.'],502);foreach($map as$j=>$entry){$value=html_entity_decode((string)$translated[$j]['translatedText'],ENT_QUOTES|ENT_HTML5,'UTF-8');$result[$entry['index']]=$value;$cache[$entry['hash']]=$value;}}
ksort($result);if(!is_dir(dirname($cacheFile)))@mkdir(dirname($cacheFile),0755,true);@file_put_contents($cacheFile,json_encode($cache,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES),LOCK_EX);tr_reply(['ok'=>true,'translations'=>array_values($result)]);
