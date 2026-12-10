<?php

$host = "localhost";

$dbname = "arangins_medinest";

$username = "arangins_medinest";

$password = "XmspGU8r448XFsl3";

try {

    $pdo = new PDO(

        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",

        $username,

        $password

    );

    $pdo->setAttribute(

        PDO::ATTR_ERRMODE,

        PDO::ERRMODE_EXCEPTION

    );

} catch(PDOException $e){

    die("Database Connection Error: " . $e->getMessage());

}

?>