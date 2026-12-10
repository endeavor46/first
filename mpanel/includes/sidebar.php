<div class="sidebar">

    <h2>
        آرنگ پنل
    </h2>

    <ul>

        <li>
            <a href="<?= $base_url ?>index.php">
                🏠 داشبورد
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>articles/index.php">
                📝 مقالات
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>categories/index.php">
                📂 دسته بندی ها
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>content/index.php">
                ✏️ مدیریت محتوای سایت
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>media/index.php">
                🖼 رسانه ها
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>visits/index.php">
                📊 آمار ورود و خروج
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>requests/index.php">
                📋 درخواست بیماران
                <?php
                    $__unread = 0;
                    try {
                        $__unread = (int) $pdo->query("SELECT COUNT(*) FROM patient_requests WHERE is_read = 0")->fetchColumn();
                    } catch (Exception $e) {
                        $__unread = 0;
                    }
                    if ($__unread > 0) {
                        echo '<span style="background:#c0392b;color:#fff;border-radius:20px;padding:1px 8px;font-size:11px;margin-inline-start:6px;">' . $__unread . '</span>';
                    }
                ?>
            </a>
        </li>

        <li>
            <a href="#">
                ⚙ تنظیمات
            </a>
        </li>

        <li>
            <a href="<?= $base_url ?>logout.php">
                خروج
            </a>
        </li>

    </ul>

</div>