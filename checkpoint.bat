@echo off
setlocal enabledelayedexpansion
cd /d "C:\Web"

if "%~1"=="" goto :usage
if /i "%~1"=="save" goto :save
if /i "%~1"=="list" goto :list
if /i "%~1"=="restore" goto :restore
goto :usage

:save
set "MSG=%~2"
if "%MSG%"=="" set "MSG=Checkpoint perubahan OGIP 2027"
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "TS=%%i"
set "TAG=checkpoint-%TS%"
git add -A
git commit -m "%MSG%" 2>nul
git tag -a "%TAG%" -m "%MSG%"
echo Checkpoint tersimpan: %TAG% (%MSG%)
echo Untuk kembali ke titik ini kapan saja: checkpoint.bat restore %TAG%
goto :eof

:list
echo Daftar checkpoint Git yang tersedia:
git tag -l "checkpoint-*" --sort=-creatordate -n1
goto :eof

:restore
if "%~2"=="" (
    echo Sebutkan nama checkpoint. Contoh: checkpoint.bat restore checkpoint-stable-v1
    goto :eof
)
echo Mengembalikan proyek ke checkpoint %~2 ...
git reset --hard "%~2"
echo Proyek berhasil dikembalikan ke %~2.
goto :eof

:usage
echo Pemakaian Git Checkpoint OGIP 2027:
echo   checkpoint.bat save "keterangan perubahan"   ^> Simpan checkpoint baru
echo   checkpoint.bat list                          ^> Lihat semua checkpoint
echo   checkpoint.bat restore ^<nama-checkpoint^>     ^> Kembali ke checkpoint jika ada error
