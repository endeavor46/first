<?php

session_start();

include "includes/config.php";

$error = "";

if(isset($_POST['login'])){

    $username = trim($_POST['username']);

    $password = trim($_POST['password']);

    if($username == $admin_username && $password == $admin_password){

        $_SESSION['admin'] = true;

        header("Location: index.php");

        exit();

    }else{

        $error = "نام کاربری یا رمز عبور اشتباه است";

    }

}

?>

<!DOCTYPE html>

<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>
ورود مدیریت
</title>

<link rel="stylesheet" href="css/style.css">

</head>

<body>

<div class="login-box">

<h2>
ورود مدیریت
</h2>

<?php if($error){ ?>

<p class="error">

<?= $error ?>

</p>

<?php } ?>

<form method="POST">

<input

type="text"

name="username"

placeholder="نام کاربری"

required

>

<input

type="password"

name="password"

placeholder="رمز عبور"

required

>

<button

type="submit"

name="login"

>

ورود

</button>

</form>

</div>

</body>

</html>