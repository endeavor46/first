<?php
include "../includes/database.php";

if (!isset($_GET['id'])) {
    header("Location: index.php");
    exit();
}
$id = $_GET['id'];

$stmt = $pdo->prepare("SELECT articles.*, categories.name AS category_name FROM articles LEFT JOIN categories ON articles.category_id = categories.id WHERE articles.id = ?");
$stmt->execute([$id]);
$article = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$article) {
    http_response_code(404);
    echo "مقاله پیدا نشد";
    exit();
}

$stmtImages = $pdo->prepare("SELECT image FROM article_images WHERE article_id = ? ORDER BY id ASC");
$stmtImages->execute([$id]);
$images = $stmtImages->fetchAll(PDO::FETCH_ASSOC);
$title = htmlspecialchars($article['title']);
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<title><?= $title; ?> | کلینیک تخصصی آرنگ</title>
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
            <span class="eyebrow"><?= htmlspecialchars($article['category_name'] ?? 'مقالات آموزشی'); ?></span>
            <h1><?= $title; ?></h1>
            <p><?= htmlspecialchars($article['created_at']); ?></p>
        </div>
    </section>

    <section class="articles-section">
        <article class="single-article">
            <?php if (count($images) > 0) { ?>
            <div class="single-gallery">
                <?php foreach ($images as $img) { ?>
                <div class="gallery-item">
                    <img src="../mpanel/uploads/articles/<?= htmlspecialchars($img['image']); ?>" alt="<?= $title; ?>" loading="lazy">
                </div>
                <?php } ?>
            </div>
            <?php } ?>

            <div class="article-content"><?= nl2br($article['content']); ?></div>

            <a class="article-back" href="index.php">بازگشت به مقالات</a>
        </article>
    </section>
</main>

<?php include "../includes/footer.php"; ?>

<script src="../main.js?v=20261122" defer></script>
</body>
</html>
