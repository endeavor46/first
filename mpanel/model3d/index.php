<?php
include "../includes/config.php";
if (!isset($_SESSION['admin'])) { header('Location: ../login.php'); exit(); }
if (empty($_SESSION['model3d_csrf'])) $_SESSION['model3d_csrf'] = bin2hex(random_bytes(32));
$csrf = htmlspecialchars($_SESSION['model3d_csrf'], ENT_QUOTES, 'UTF-8');
?><!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>مدل سه‌بعدی سایت | پنل آرنگ</title><link rel="stylesheet" href="../css/style.css">
<style>
.model-upload-card{max-width:900px;background:#fff;border-radius:18px;padding:24px;box-shadow:0 10px 30px #12233a12}.model-drop{border:2px dashed #9bb1c5;border-radius:16px;padding:30px;text-align:center;background:#f7fafc}.model-drop input{display:block;margin:18px auto}.model-status{margin-top:16px;line-height:1.9}.model-progress{height:12px;background:#e8eef4;border-radius:99px;overflow:hidden;margin-top:12px}.model-progress>span{display:block;height:100%;width:0;background:#23895a;transition:width .15s}.model-current{margin:18px 0;padding:16px;border-radius:12px;background:#f0f7f5;overflow-wrap:anywhere}.model-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.muted{color:#60748a;font-size:13px;line-height:1.9}
</style>
</head>
<body><div class="panel"><?php include "../includes/sidebar.php"; ?><div class="main"><?php include "../includes/topbar.php"; ?><div class="content">
<h1>مدیریت مدل سه‌بعدی صفحهٔ اصلی</h1>
<div class="model-upload-card">
<p class="muted">فایل GLB پیشنهاد می‌شود. آپلود به تکه‌های کوچک تقسیم می‌شود و این برنامه سقف حجمی ثابتی تعیین نمی‌کند؛ بااین‌حال ظرفیت هاست، فضای دیسک و محدودیت‌های سرویس‌دهنده همچنان اعمال می‌شوند. فایل glTF باید منابع تصویری و بافت‌ها را درون خود (data URI) داشته باشد.</p>
<div class="model-current" id="currentModel">در حال دریافت وضعیت مدل…</div>
<div class="model-drop"><label for="modelFile"><strong>انتخاب فایل GLB یا glTF</strong></label><input id="modelFile" type="file" accept=".glb,.gltf,model/gltf-binary,model/gltf+json"><button id="uploadModel" class="add-btn" type="button">آپلود و انتشار مدل</button></div>
<div class="model-progress" aria-label="پیشرفت آپلود"><span id="progressBar"></span></div><p class="model-status" id="uploadStatus" role="status" aria-live="polite"></p>
<div class="model-actions"><button id="deleteModel" class="add-btn" type="button" style="background:#a83232">حذف مدل فعلی</button><a class="add-btn" href="../../index.html">بازگشت به سایت</a></div>
</div></div></div></div>
<script>
(()=>{'use strict';const file=document.getElementById('modelFile'),upload=document.getElementById('uploadModel'),del=document.getElementById('deleteModel'),status=document.getElementById('uploadStatus'),bar=document.getElementById('progressBar'),current=document.getElementById('currentModel');let csrf='';
const api='api.php';function say(text,error=false){status.textContent=text;status.style.color=error?'#a83232':'#176b45'}
async function call(action,data={},form=null){const opts={method:action==='csrf'?'GET':'POST',headers:{'Accept':'application/json'}};if(opts.method==='POST'){if(form){form.append('csrf',csrf);opts.body=form}else{opts.headers['Content-Type']='application/json';opts.body=JSON.stringify({...data,csrf})}}const res=await fetch(api+'?action='+encodeURIComponent(action),opts);const json=await res.json();if(!res.ok||!json.ok)throw new Error(json.error||'درخواست ناموفق بود.');return json}
async function load(){try{const x=await call('csrf');csrf=x.csrf;current.textContent=x.model?('مدل فعال: '+x.model.name+' — '+(x.model.size/1048576).toFixed(1)+' MiB'):'هنوز مدلی برای صفحهٔ اصلی ثبت نشده است.';del.disabled=!x.model}catch(e){say(e.message,true)}}
upload.addEventListener('click',async()=>{const f=file.files&&file.files[0];if(!f){say('ابتدا فایل مدل را انتخاب کنید.',true);return}upload.disabled=true;bar.style.width='0%';say('آماده‌سازی آپلود…');let id='';try{const init=await call('init',{name:f.name,size:f.size});id=init.upload_id;for(let i=0;i<init.chunks;i++){const start=i*init.chunk_size,end=Math.min(f.size,start+init.chunk_size),form=new FormData();form.append('upload_id',id);form.append('index',String(i));form.append('chunk',f.slice(start,end),f.name+'.part');await call('chunk',{},form);bar.style.width=Math.round((i+1)/init.chunks*95)+'%';say('در حال ارسال فایل… '+Math.round((i+1)/init.chunks*100)+'%')}say('در حال بررسی و انتشار مدل…');await call('complete',{upload_id:id});bar.style.width='100%';say('مدل با موفقیت منتشر شد. صفحهٔ اصلی را تازه‌سازی کنید.');file.value='';await load()}catch(e){if(id)try{await call('cancel',{upload_id:id})}catch{}say(e.message,true)}finally{upload.disabled=false}});
del.addEventListener('click',async()=>{if(!confirm('مدل سه‌بعدی فعلی حذف شود؟'))return;del.disabled=true;try{await call('delete');say('مدل حذف شد.');bar.style.width='0%';await load()}catch(e){say(e.message,true);del.disabled=false}});load()})();
</script></body></html>
