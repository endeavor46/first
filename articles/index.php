<?php
include "../includes/database.php";

$stmt = $pdo->prepare("SELECT * FROM articles ORDER BY created_at DESC");
$stmt->execute();
$articles = $stmt->fetchAll(PDO::FETCH_ASSOC);

$stmtImages = $pdo->prepare("SELECT image FROM article_images WHERE article_id = ? ORDER BY id ASC LIMIT 1");
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<title>مقالات آموزشی | کلینیک تخصصی آرنگ</title>
<meta name="description" content="مقالات آموزشی کلینیک تخصصی آرنگ درباره اسکن کف پا، کفی طبی، مشکلات پا و ارتوپدی فنی.">
<link rel="icon" type="image/png" href="../images/logo.jpeg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../pages/all1.css?v=20261122">
<link rel="stylesheet" href="articles.css?v=20261122">
</head>
<body>

<?php include "../includes/header.php"; ?>

<main>
    <section class="page-hero">
        <div class="page-hero-inner">
            <span class="eyebrow">مقالات آموزشی</span>
            <h1>مقالات کلینیک آرنگ</h1>
            <p>مطالب آموزشی درباره اسکن کف پا، کفی طبی، مشکلات پا و ارتوپدی فنی</p>
        </div>
    </section>

    <section class="articles-section">
        <?php if (count($articles) == 0) { ?>
            <p class="empty-message">هنوز مقاله‌ای منتشر نشده است.</p>
        <?php } else { ?>
        <div class="articles-grid">
        <?php foreach ($articles as $article) {
            $stmtImages->execute([$article['id']]);
            $cover = $stmtImages->fetchColumn();
            $excerpt = mb_substr(strip_tags($article['content']), 0, 150);
        ?>
            <article class="article-card">
                <a class="article-thumb" href="single.php?id=<?= (int)$article['id']; ?>">
                    <?php if ($cover) { ?>
                        <img src="../mpanel/uploads/articles/<?= htmlspecialchars($cover); ?>" alt="<?= htmlspecialchars($article['title']); ?>" loading="lazy">
                    <?php } else { ?>
                        <span class="article-thumb-empty"></span>
                    <?php } ?>
                </a>
                <div class="article-body">
                    <div class="article-meta"><span><?= htmlspecialchars($article['created_at']); ?></span></div>
                    <h2><a href="single.php?id=<?= (int)$article['id']; ?>"><?= htmlspecialchars($article['title']); ?></a></h2>
                    <p><?= htmlspecialchars($excerpt); ?>...</p>
                    <a class="article-more" href="single.php?id=<?= (int)$article['id']; ?>">مطالعه کامل مقاله</a>
                </div>
            </article>
        <?php } ?>
        </div>
        <?php } ?>
    </section>
</main>

<?php include "../includes/footer.php"; ?>

<script src="../main.js?v=20261122" defer></script>
</body>
</html>
