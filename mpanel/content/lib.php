<?php

define('SITE_ROOT', realpath(__DIR__ . '/../..'));
define('CONTENT_FILE', SITE_ROOT . '/data/site-content.js');

function content_load()
{
    if (!is_file(CONTENT_FILE)) {
        return [];
    }
    $raw = file_get_contents(CONTENT_FILE);
    $raw = preg_replace('/^\s*window\.SITE_CONTENT\s*=\s*/', '', $raw);
    $raw = rtrim(trim($raw), ';');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function content_save($data)
{
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP);
    if (!is_dir(dirname(CONTENT_FILE))) {
        mkdir(dirname(CONTENT_FILE), 0755, true);
    }
    return file_put_contents(CONTENT_FILE, 'window.SITE_CONTENT=' . $json . ';', LOCK_EX) !== false;
}

function content_dom($relPath)
{
    $file = SITE_ROOT . '/' . $relPath;
    $dom = new DOMDocument();
    if (!is_file($file)) {
        return $dom;
    }
    libxml_use_internal_errors(true);
    $dom->loadHTML('<?xml encoding="UTF-8">' . file_get_contents($file));
    libxml_clear_errors();
    return $dom;
}

function content_norm_lines($s)
{
    $lines = explode("\n", $s);
    $out = [];
    foreach ($lines as $l) {
        $l = trim(preg_replace('/[ \t\r\f\v\x{00A0}]+/u', ' ', $l));
        if ($l !== '') {
            $out[] = $l;
        }
    }
    return implode("\n", $out);
}

function content_node_text($node)
{
    $clone = $node->cloneNode(true);
    $brs = [];
    foreach ($clone->getElementsByTagName('br') as $br) {
        $brs[] = $br;
    }
    foreach ($brs as $br) {
        $br->parentNode->replaceChild($clone->ownerDocument->createTextNode("\n"), $br);
    }
    return content_norm_lines($clone->textContent);
}

function content_page_texts($relPath)
{
    $dom = content_dom($relPath);
    $xp = new DOMXPath($dom);
    $tags = 'self::h1 or self::h2 or self::h3 or self::h4 or self::p or self::li or self::span or self::a or self::strong or self::div or self::label';
    $nodes = $xp->query('//body//*[' . $tags . ']'
        . '[not(ancestor::header) and not(ancestor::footer) and not(ancestor::form) and not(ancestor::nav)]'
        . '[not(ancestor::*[contains(concat(" ", normalize-space(@class), " "), " footer-contact ")])]'
        . '[not(ancestor::script) and not(ancestor::style)]');
    $list = [];
    foreach ($nodes as $n) {
        $ok = true;
        foreach ($n->childNodes as $c) {
            if ($c->nodeType === XML_ELEMENT_NODE && strtolower($c->nodeName) !== 'br') {
                $ok = false;
                break;
            }
        }
        if (!$ok) {
            continue;
        }
        $t = content_node_text($n);
        if (mb_strlen($t) < 2 || isset($list[$t])) {
            continue;
        }
        $list[$t] = $t;
    }
    return array_values($list);
}

function content_slider_defaults()
{
    $dom = content_dom('index.html');
    $xp = new DOMXPath($dom);
    $out = [];
    foreach ($xp->query('//div[contains(@class,"accordion-slider")]/div[contains(@class,"slide")]') as $slide) {
        $get = function ($cls) use ($xp, $slide) {
            $n = $xp->query('.//*[contains(@class,"' . $cls . '")]', $slide)->item(0);
            return $n ? content_node_text($n) : '';
        };
        $badges = [];
        foreach ($xp->query('.//div[contains(@class,"badge")]/span', $slide) as $b) {
            $badges[] = content_node_text($b);
        }
        $out[] = [
            'brand' => $get('car-brand'),
            'name' => $get('car-name'),
            'subtitle' => $get('car-subtitle'),
            'badges' => $badges,
        ];
    }
    return $out;
}

function content_faq_defaults()
{
    $dom = content_dom('pages/Fag.html');
    $xp = new DOMXPath($dom);
    $out = [];
    foreach ($xp->query('//div[contains(@class,"faq-category")]') as $cat) {
        $title = $xp->query('.//h2[contains(@class,"faq-category-title")]', $cat)->item(0);
        $items = [];
        foreach ($xp->query('.//details[contains(@class,"faq-item")]', $cat) as $d) {
            $q = $xp->query('./summary', $d)->item(0);
            $a = $xp->query('.//*[contains(@class,"faq-answer")]', $d)->item(0);
            $items[] = [
                'q' => $q ? content_node_text($q) : '',
                'a' => $a ? content_node_text($a) : '',
            ];
        }
        $out[] = ['title' => $title ? content_node_text($title) : '', 'items' => $items];
    }
    return $out;
}

function content_image_key($src)
{
    $src = trim($src);
    if ($src === '' || preg_match('#^(https?:)?//#i', $src) || strpos($src, 'data:') === 0 || strpos($src, '<?') !== false) {
        return null;
    }
    $src = preg_replace('#[?\#].*$#', '', $src);
    $src = preg_replace('#^(\.\./|\./|/)+#', '', $src);
    return $src === '' ? null : $src;
}

function content_site_images()
{
    $files = array_merge(['index.html'], array_map(function ($f) {
        return 'pages/' . basename($f);
    }, glob(SITE_ROOT . '/pages/*.html')));
    $images = [];
    foreach ($files as $rel) {
        $file = SITE_ROOT . '/' . $rel;
        if (!is_file($file)) {
            continue;
        }
        $html = file_get_contents($file);
        $found = [];
        if (preg_match_all('/<img\b[^>]*?\bsrc="([^"]+)"/i', $html, $m)) {
            $found = array_merge($found, $m[1]);
        }
        if (preg_match_all('/style="[^"]*url\(\s*[\'&quot;]*([^\'")&]+)/i', $html, $m)) {
            $found = array_merge($found, $m[1]);
        }
        foreach ($found as $src) {
            $key = content_image_key($src);
            if ($key === null || !preg_match('/\.(jpe?g|png|webp|gif|svg)$/i', $key)) {
                continue;
            }
            $images[$key][$rel] = true;
        }
    }
    ksort($images);
    return $images;
}
