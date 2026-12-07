@echo off
title OGIP 2027 - Laravel + MariaDB Server
cd /d "C:\Web"
echo Memeriksa layanan MariaDB lokal (port 3306)...
netstat -ano | findstr ":3306 " | findstr "LISTENING" >nul
if %errorlevel% neq 0 (
    echo Menyalakan MariaDB 11.4 di latar belakang...
    start "MariaDB-11.4" /B "C:\Web\.mariadb\bin\mariadbd.exe" --defaults-file="C:\Web\.mariadb\data\my.ini" --port=3306
    timeout /t 3 /nobreak >nul
)
set "PHP_INI_SCAN_DIR=;C:\Web\.php-conf"
echo MariaDB aktif. Menyalakan server Laravel OGIP 2027 di http://127.0.0.1:8000 ...
php artisan serve --host=0.0.0.0 --port=8000
