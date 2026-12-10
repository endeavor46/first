<?php

include "../includes/config.php";
include "../database.php";
include "lib.php";

if (!isset($_SESSION['admin'])) {
    header("Location: ../login.php");
    exit();
}

$tabs = [
    'images' => 'تصاویر سایت',
    'slider' => 'متن اسلایدر',
    'faq' => 'پاسخ به سوالات',
    'aboutus' => 'درباره ما',
    'contactus' => 'تماس با ما',
];
$tab = $_GET['tab'] ?? 'images';
if (!isset($tabs[$tab])) {
    $tab = 'images';
}

$data = content_load();
$message = '';
$error = '';

function h($s)
{
    return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($tab === 'images') {
        $map = $data['images'] ?? [];
        $uploadDir = SITE_ROOT . '/mpanel/uploads/site/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        $exts = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];

        if ($action === 'reset' && isset($_POST['key'])) {
            $key = $_POST['key'];
            if (isset($map[$key])) {
                $old = SITE_ROOT . '/' . $map[$key];
                if (strpos($map[$key], 'mpanel/uploads/site/') === 0 && is_file($old)) {
                    unlink($old);
                }
                unset($map[$key]);
                $message = 'تصویر به حالت اولیه برگشت.';
            }
        } elseif ($action === 'upload' && isset($_POST['key'], $_FILES['file'])) {
            $key = $_POST['key'];
            $f = $_FILES['file'];
            $valid = array_key_exists($key, content_site_images());
            if (!$valid) {
                $error = 'تصویر نامعتبر است.';
            } elseif ($f['error'] !== UPLOAD_ERR_OK) {
                $error = 'آپلود فایل ناموفق بود.';
            } else {
                $info = @getimagesize($f['tmp_name']);
                if (!$info || !isset($exts[$info['mime']])) {
                    $error = 'فقط تصاویر JPG، PNG، WEBP و GIF مجاز است.';
                } else {
                    $name = 'img_' . bin2hex(random_bytes(6)) . '.' . $exts[$info['mime']];
                    if (move_uploaded_file($f['tmp_name'], $uploadDir . $name)) {
                        if (isset($map[$key]) && strpos($map[$key], 'mpanel/uploads/site/') === 0) {
                            @unlink(SITE_ROOT . '/' . $map[$key]);
                        }
                        $map[$key] = 'mpanel/uploads/site/' . $name;
                        $message = 'تصویر جایگزین شد.';
                    } else {
                        $error = 'ذخیره فایل ممکن نشد. دسترسی پوشه uploads/site را بررسی کنید.';
                    }
                }
            }
        }
        $data['images'] = $map;
        if (!$map) {
            unset($data['images']);
        }
    }

    if ($tab === 'slider') {
        if ($action === 'reset') {
            unset($data['slider']);
            $message = 'متن اسلایدر به حالت اولیه برگشت.';
        } else {
            $slides = [];
            foreach (($_POST['slide'] ?? []) as $s) {
                $slides[] = [
                    'brand' => trim($s['brand'] ?? ''),
                    'name' => trim($s['name'] ?? ''),
                    'subtitle' => trim($s['subtitle'] ?? ''),
                    'badges' => array_values(array_map('trim', $s['badges'] ?? [])),
                ];
            }
            $data['slider'] = $slides;
            $message = 'متن اسلایدر ذخیره شد.';
        }
    }

    if ($tab === 'faq') {
        if ($action === 'reset') {
            unset($data['faq']);
            $message = 'سوالات به حالت اولیه برگشت.';
        } else {
            $cats = [];
            foreach (($_POST['cat'] ?? []) as $c) {
                $items = [];
                foreach (($c['items'] ?? []) as $it) {
                    $q = trim(str_replace("\r", '', $it['q'] ?? ''));
                    $a = trim(str_replace("\r", '', $it['a'] ?? ''));
                    if ($q !== '' && $a !== '') {
                        $items[] = ['q' => $q, 'a' => $a];
                    }
                }
                $title = trim($c['title'] ?? '');
                if ($title !== '' && $items) {
                    $cats[] = ['title' => $title, 'items' => $items];
                }
            }
            if ($cats) {
                $data['faq'] = $cats;
                $message = 'سوالات متداول ذخیره شد.';
            } else {
                $error = 'حداقل یک دسته با یک سوال و پاسخ لازم است.';
            }
        }
    }

    if ($tab === 'aboutus' || $tab === 'contactus') {
        if ($action === 'reset') {
            unset($data['texts'][$tab]);
            $message = 'متن‌ها به حالت اولیه برگشت.';
        } else {
            $map = [];
            $orig = $_POST['o'] ?? [];
            $new = $_POST['t'] ?? [];
            foreach ($orig as $i => $o) {
                $o = content_norm_lines(str_replace("\r", '', $o));
                $n = content_norm_lines(str_replace("\r", '', $new[$i] ?? ''));
                if ($n !== '' && $n !== $o) {
                    $map[$o] = $n;
                }
            }
            if ($map) {
                $data['texts'][$tab] = $map;
            } else {
                unset($data['texts'][$tab]);
            }
            $message = 'متن‌ها ذخیره شد.';
        }
        if (empty($data['texts'])) {
            unset($data['texts']);
        }
    }

    if ($error === '' && !content_save($data)) {
        $error = 'ذخیره انجام نشد. دسترسی نوشتن پوشه data را بررسی کنید.';
        $message = '';
    }
}

$pageFile = ['aboutus' => 'pages/aboutus.html', 'contactus' => 'pages/contactus.html'];
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>مدیریت محتوای سایت</title>
<link rel="stylesheet" href="../css/style.css">
<style>
.ct-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.ct-tabs a{padding:10px 20px;border-radius:8px;background:#fff;border:1px solid #d9e2ec;color:#234d78;text-decoration:none;font-weight:600}
.ct-tabs a.on{background:#234d78;color:#fff;border-bottom:3px solid #23895a}
.ct-box{background:#fff;border:1px solid #e1e8ef;border-radius:14px;padding:20px;margin-bottom:18px;box-shadow:0 6px 18px rgba(18,35,58,.05)}
.ct-box h3{margin:0 0 14px;color:#183a5e;font-size:16px}
.ct-box label{display:block;font-size:13px;color:#4a6382;margin:10px 0 5px}
.ct-box input[type=text],.ct-box textarea{width:100%;padding:10px 12px;border:1px solid #cbd7e3;border-radius:8px;font:inherit;box-sizing:border-box}
.ct-box textarea{min-height:76px;resize:vertical}
.ct-msg{padding:12px 16px;border-radius:8px;margin-bottom:18px}
.ct-ok{background:#e6f4ec;color:#176b45}
.ct-err{background:#fdeaea;color:#a12b2b}
.ct-btn{display:inline-block;padding:10px 26px;border:0;border-radius:8px;background:#234d78;color:#fff;border-bottom:3px solid #23895a;cursor:pointer;font:inherit;font-weight:600}
.ct-btn.sec{background:#fff;color:#234d78;border:1px solid #cbd7e3}
.ct-btn.del{background:#fff;color:#a12b2b;border:1px solid #e3b9b9}
.ct-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.ct-img{background:#fff;border:1px solid #e1e8ef;border-radius:12px;padding:12px}
.ct-img img{width:100%;height:150px;object-fit:cover;border-radius:8px;background:#eef3f8}
.ct-img small{display:block;direction:ltr;text-align:left;color:#4a6382;margin:8px 0;word-break:break-all}
.ct-img .used{font-size:12px;color:#7a8ea3;margin-bottom:8px}
.ct-img .tag{display:inline-block;background:#e6f4ec;color:#176b45;border-radius:20px;padding:2px 10px;font-size:12px;margin-bottom:6px}
.ct-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.ct-hint{color:#4a6382;font-size:13px;margin:0 0 16px;line-height:1.9}
</style>
</head>
<body>
<div class="panel">
<?php include "../includes/sidebar.php"; ?>
<div class="main">
<?php include "../includes/topbar.php"; ?>
<div class="content">

<h1>مدیریت محتوای سایت</h1>

<div class="ct-tabs">
<?php foreach ($tabs as $k => $v) { ?>
    <a href="?tab=<?= $k ?>" class="<?= $k === $tab ? 'on' : '' ?>"><?= h($v) ?></a>
<?php } ?>
</div>

<?php if ($message) { ?><div class="ct-msg ct-ok"><?= h($message) ?></div><?php } ?>
<?php if ($error) { ?><div class="ct-msg ct-err"><?= h($error) ?></div><?php } ?>

<?php if ($tab === 'images') {
    $imgs = content_site_images();
    $map = $data['images'] ?? [];
?>
<p class="ct-hint">همه تصاویر استفاده‌شده در صفحه اصلی و صفحه‌های سایت اینجا هست. برای تعویض، فایل جدید را انتخاب و «جایگزین کن» را بزنید. تصویر اصلی حذف نمی‌شود و هر زمان می‌توانید برگردانید.</p>
<div class="ct-grid">
<?php foreach ($imgs as $key => $pages) {
    $replaced = $map[$key] ?? null;
    $show = $replaced ?: $key;
?>
    <div class="ct-img">
        <?php if ($replaced) { ?><span class="tag">تغییر داده شده</span><?php } ?>
        <img src="../../<?= h($show) ?>" alt="" loading="lazy">
        <small><?= h($key) ?></small>
        <div class="used">در: <?= h(implode('، ', array_map(function ($p) { return $p === 'index.html' ? 'صفحه اصلی' : basename($p, '.html'); }, array_keys($pages)))) ?></div>
        <form method="post" enctype="multipart/form-data">
            <input type="hidden" name="action" value="upload">
            <input type="hidden" name="key" value="<?= h($key) ?>">
            <input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/gif" required>
            <div class="ct-row"><button class="ct-btn" type="submit">جایگزین کن</button></div>
        </form>
        <?php if ($replaced) { ?>
        <form method="post">
            <input type="hidden" name="action" value="reset">
            <input type="hidden" name="key" value="<?= h($key) ?>">
            <div class="ct-row"><button class="ct-btn sec" type="submit">بازگردانی</button></div>
        </form>
        <?php } ?>
    </div>
<?php } ?>
</div>

<?php } elseif ($tab === 'slider') {
    $slides = $data['slider'] ?? content_slider_defaults();
?>
<p class="ct-hint">متن چهار اسلاید صفحه اصلی را ویرایش کنید. (تصویر هر اسلاید را از تب «تصاویر سایت» عوض کنید.)</p>
<form method="post">
<?php foreach ($slides as $i => $s) { ?>
    <div class="ct-box">
        <h3>اسلاید <?= $i + 1 ?></h3>
        <label>عنوان کوچک</label>
        <input type="text" name="slide[<?= $i ?>][brand]" value="<?= h($s['brand']) ?>">
        <label>عنوان اصلی</label>
        <input type="text" name="slide[<?= $i ?>][name]" value="<?= h($s['name']) ?>">
        <label>توضیح</label>
        <input type="text" name="slide[<?= $i ?>][subtitle]" value="<?= h($s['subtitle']) ?>">
        <?php foreach ($s['badges'] as $b => $badge) { ?>
            <label>برچسب <?= $b + 1 ?></label>
            <input type="text" name="slide[<?= $i ?>][badges][<?= $b ?>]" value="<?= h($badge) ?>">
        <?php } ?>
    </div>
<?php } ?>
<div class="ct-row">
    <button class="ct-btn" type="submit">ذخیره</button>
    <button class="ct-btn sec" type="submit" name="action" value="reset" formnovalidate onclick="return confirm('متن‌ها به حالت اولیه برگردد؟')">بازگردانی پیش‌فرض</button>
</div>
</form>

<?php } elseif ($tab === 'faq') {
    $cats = $data['faq'] ?? content_faq_defaults();
?>
<p class="ct-hint">دسته‌ها و سوال‌ها را اضافه، ویرایش یا حذف کنید. ردیف‌های خالی ذخیره نمی‌شوند.</p>
<form method="post" id="faqForm">
<div id="cats">
<?php foreach ($cats as $c => $cat) { ?>
    <div class="ct-box faq-cat">
        <h3>دسته</h3>
        <input type="text" class="cat-title" value="<?= h($cat['title']) ?>" placeholder="عنوان دسته">
        <div class="items">
        <?php foreach ($cat['items'] as $it) { ?>
            <div class="faq-it">
                <label>سوال</label>
                <input type="text" class="q" value="<?= h($it['q']) ?>">
                <label>پاسخ</label>
                <textarea class="a"><?= h($it['a']) ?></textarea>
                <div class="ct-row"><button type="button" class="ct-btn del rm-it">حذف این سوال</button></div>
            </div>
        <?php } ?>
        </div>
        <div class="ct-row">
            <button type="button" class="ct-btn sec add-it">+ سوال جدید</button>
            <button type="button" class="ct-btn del rm-cat">حذف دسته</button>
        </div>
    </div>
<?php } ?>
</div>
<div class="ct-row">
    <button type="button" class="ct-btn sec" id="addCat">+ دسته جدید</button>
    <button class="ct-btn" type="submit">ذخیره</button>
    <button class="ct-btn sec" type="submit" name="action" value="reset" formnovalidate onclick="return confirm('همه سوال‌ها به حالت اولیه برگردد؟')">بازگردانی پیش‌فرض</button>
</div>
</form>
<script>
(function () {
    var cats = document.getElementById('cats');
    function itemHtml() {
        return '<div class="faq-it"><label>سوال</label><input type="text" class="q"><label>پاسخ</label><textarea class="a"></textarea><div class="ct-row"><button type="button" class="ct-btn del rm-it">حذف این سوال</button></div></div>';
    }
    function catHtml() {
        return '<div class="ct-box faq-cat"><h3>دسته</h3><input type="text" class="cat-title" placeholder="عنوان دسته"><div class="items">' + itemHtml() + '</div><div class="ct-row"><button type="button" class="ct-btn sec add-it">+ سوال جدید</button><button type="button" class="ct-btn del rm-cat">حذف دسته</button></div></div>';
    }
    document.getElementById('addCat').onclick = function () { cats.insertAdjacentHTML('beforeend', catHtml()); };
    cats.addEventListener('click', function (e) {
        var t = e.target;
        if (t.classList.contains('add-it')) t.closest('.faq-cat').querySelector('.items').insertAdjacentHTML('beforeend', itemHtml());
        if (t.classList.contains('rm-it')) t.closest('.faq-it').remove();
        if (t.classList.contains('rm-cat')) t.closest('.faq-cat').remove();
    });
    document.getElementById('faqForm').addEventListener('submit', function (e) {
        if (e.submitter && e.submitter.value === 'reset') return;
        this.querySelectorAll('input[data-gen]').forEach(function (n) { n.remove(); });
        var form = this;
        function add(name, val) {
            var i = document.createElement('input');
            i.type = 'hidden'; i.name = name; i.value = val; i.setAttribute('data-gen', '1');
            form.appendChild(i);
        }
        cats.querySelectorAll('.faq-cat').forEach(function (c, ci) {
            add('cat[' + ci + '][title]', c.querySelector('.cat-title').value);
            c.querySelectorAll('.faq-it').forEach(function (it, ii) {
                add('cat[' + ci + '][items][' + ii + '][q]', it.querySelector('.q').value);
                add('cat[' + ci + '][items][' + ii + '][a]', it.querySelector('.a').value);
            });
        });
    });
})();
</script>

<?php } else {
    $texts = content_page_texts($pageFile[$tab]);
    $map = $data['texts'][$tab] ?? [];
?>
<p class="ct-hint">متن‌های صفحه «<?= h($tabs[$tab]) ?>» را ویرایش کنید. برای رفتن به خط بعد از Enter استفاده کنید. فرم و تصاویر از اینجا تغییر نمی‌کنند.</p>
<form method="post">
<?php foreach ($texts as $i => $t) { ?>
    <div class="ct-box">
        <input type="hidden" name="o[<?= $i ?>]" value="<?= h($t) ?>">
        <textarea name="t[<?= $i ?>]" rows="<?= max(2, min(8, (int)(mb_strlen($map[$t] ?? $t) / 70) + 1)) ?>"><?= h($map[$t] ?? $t) ?></textarea>
    </div>
<?php } ?>
<div class="ct-row">
    <button class="ct-btn" type="submit">ذخیره</button>
    <button class="ct-btn sec" type="submit" name="action" value="reset" formnovalidate onclick="return confirm('متن‌ها به حالت اولیه برگردد؟')">بازگردانی پیش‌فرض</button>
</div>
</form>
<?php } ?>

</div>
</div>
</div>
</body>
</html>
