<?php // 本机预览用：点开头的文件和文件夹（.vscode 之类）一律不给看
if (preg_match('#/\.#', rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/'))) { http_response_code(404); exit('404'); }
return false;
