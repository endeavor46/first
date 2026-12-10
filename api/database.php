<?php
// Database access shared by the integrated modules.
// Prefer environment variables; if they are missing, fall back to the existing mpanel database configuration.

if (getenv('DB_HOST') !== false || getenv('DB_NAME') !== false) {
    $host = getenv('DB_HOST') ?: 'localhost';
    $dbname = getenv('DB_NAME') ?: '';
    $username = getenv('DB_USER') ?: '';
    $password = getenv('DB_PASS') ?: '';
    $pdo = new PDO("mysql:host={$host};dbname={$dbname};charset=utf8mb4", $username, $password, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
} else {
    require dirname(__DIR__) . '/mpanel/database.php';
}

function ensure_integrated_schema(PDO $pdo): void {
    $pdo->exec("CREATE TABLE IF NOT EXISTS appointment_services (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name_fa VARCHAR(120) NOT NULL,
      name_en VARCHAR(150) NOT NULL DEFAULT '',
      description_fa TEXT NULL,
      description_en TEXT NULL,
      duration_minutes INT NOT NULL DEFAULT 30,
      active TINYINT(1) NOT NULL DEFAULT 1,
      sort_order INT NOT NULL DEFAULT 0,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $pdo->exec("CREATE TABLE IF NOT EXISTS appointment_schedule (
      weekday TINYINT UNSIGNED NOT NULL PRIMARY KEY,
      open_from TIME NULL,
      open_to TIME NULL,
      slot_minutes INT NOT NULL DEFAULT 30,
      break_from TIME NULL,
      break_to TIME NULL,
      enabled TINYINT(1) NOT NULL DEFAULT 1
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $count = (int)$pdo->query("SELECT COUNT(*) FROM appointment_services")->fetchColumn();
    if ($count === 0) {
        $pdo->exec("INSERT INTO appointment_services (name_fa,name_en,description_fa,description_en,duration_minutes,active,sort_order) VALUES
        ('مشاوره و ارزیابی پا','Podiatric assessment','معاینه و ارزیابی مشکلات پا','Foot and podiatric assessment',30,1,1),
        ('اسکن استاتیک پا','Static foot scan','ثبت وضعیت ایستادهٔ کف پا','Static foot scanning',30,1,2),
        ('اسکن داینامیک پا','Dynamic foot scan','اسکن کف پا در حالت حرکت','Dynamic foot scanning',40,1,3),
        ('اسکن سه‌بعدی پا','3D foot scan','ثبت آناتومی سه‌بعدی پای بیمار','Three-dimensional foot scanning',45,1,4),
        ('طراحی کفی و ارتوز','Insole and orthotic fitting','مشاوره، نمونه‌گیری و تنظیم کفی سفارشی','Custom insole and orthotic fitting',45,1,5)");
    }

    $count = (int)$pdo->query("SELECT COUNT(*) FROM appointment_schedule")->fetchColumn();
    if ($count === 0) {
        $stmt = $pdo->prepare("INSERT INTO appointment_schedule (weekday,open_from,open_to,slot_minutes,break_from,break_to,enabled) VALUES (?,?,?,?,?,?,?)");
        for ($weekday=0;$weekday<=6;$weekday++) {
            $stmt->execute([$weekday,'09:00:00','19:30:00',30,'13:00:00','14:00:00',$weekday===5?0:1]);
        }
    }

    $pdo->exec("CREATE TABLE IF NOT EXISTS appointments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      service_id INT NULL,
      patient_name VARCHAR(100) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      email VARCHAR(150) NULL,
      appointment_date DATE NOT NULL,
      start_time TIME NOT NULL,
      end_time TIME NOT NULL,
      status ENUM('pending','confirmed','done','cancelled','rejected') NOT NULL DEFAULT 'pending',
      message TEXT NULL,
      public_token_hash CHAR(64) NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NULL,
      INDEX idx_appointment_date (appointment_date),
      INDEX idx_appointment_status (status),
      INDEX idx_appointment_phone (phone)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $pdo->exec("CREATE TABLE IF NOT EXISTS appointment_attachments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      appointment_id INT NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      stored_name VARCHAR(255) NOT NULL,
      file_type VARCHAR(100) NOT NULL,
      file_size INT UNSIGNED NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_appointment_attachment (appointment_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $pdo->exec("CREATE TABLE IF NOT EXISTS appointment_closed_dates (
      id INT AUTO_INCREMENT PRIMARY KEY,
      date_from DATE NOT NULL,
      date_to DATE NOT NULL,
      reason VARCHAR(255) NULL,
      INDEX idx_closed_dates (date_from,date_to)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $pdo->exec("CREATE TABLE IF NOT EXISTS appointment_closed_slots (
      id INT AUTO_INCREMENT PRIMARY KEY,
      appointment_date DATE NOT NULL,
      slot_time TIME NOT NULL,
      UNIQUE KEY unique_closed_slot (appointment_date,slot_time)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}
