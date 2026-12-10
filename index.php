<?php
// Root entry point: retain the legacy homepage markup and attach the shared language and 3D modules.
$html = file_get_contents(__DIR__ . '/index.html');
if ($html === false) { http_response_code(500); exit('Homepage is unavailable.'); }
$inject = '<script src="js/site-translate.js" defer></script><script src="js/arang-3d-home.js" defer></script>';
$html = str_ireplace('</body>', $inject . '</body>', $html);
echo $html;
