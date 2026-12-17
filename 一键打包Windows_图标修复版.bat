@echo off
chcp 65001 >nul
title 绿茵西语 - 打包（图标完整修复版）
cd /d "%~dp0"

echo ============================================================
echo   绿茵西语 打包：安装器图标 + 快捷方式图标 + 窗口图标 全修复
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 ( echo [错误] 没检测到 Node.js & pause & exit /b 1 )

REM 1. 重建单文件
echo [1/5] 重建 index.html
python build.py
if errorlevel 1 ( echo [提示] Python 不可用，沿用现有 index.html )

REM 2. 组装 win-unpacked（图标一并拷进去）
echo [2/5] 组装应用主体
if not exist "dist\win-unpacked" mkdir "dist\win-unpacked"
copy /Y index.html "dist\win-unpacked\index.html" >nul
copy /Y main.js "dist\win-unpacked\main.js" >nul
copy /Y package.json "dist\win-unpacked\package.json" >nul
xcopy /E /Y /I build "dist\win-unpacked\build" >nul
xcopy /E /Y /I "node_modules\electron\dist\*" "dist\win-unpacked" >nul
if exist "node_modules\electron\dist\resources\default_app.asar" copy /Y "node_modules\electron\dist\resources\default_app.asar" "dist\win-unpacked\resources\default_app.asar" >nul

REM 3. 给内层 exe 换图标（窗口/任务栏图标）
echo [3/5] 替换内层 exe 图标
set RCEDIT=
for /f "delims=" %%i in ('dir /s /b "%LOCALAPPDATA%\electron-builder\Cache\winCodeSign\*rcedit-x64.exe" 2^>nul') do if not defined RCEDIT set "RCEDIT=%%i"
if defined RCEDIT (
  "%RCEDIT%" "dist\win-unpacked\绿茵西语.exe" --set-icon "build\icon.ico"
  if errorlevel 1 ( echo [警告] 图标替换失败，继续打包 ) else ( echo [OK] 内层 exe 图标已替换 )
) else (
  echo [警告] 没找到 rcedit-x64.exe，跳过内层图标替换
)

REM 4. 生成 app.asar
echo [4/5] 生成 app.asar
if not exist "dist\win-unpacked\resources" mkdir "dist\win-unpacked\resources"
node tools\make_asar.js
if errorlevel 1 ( echo [错误] app.asar 生成失败 & pause & exit /b 1 )

REM 5. NSIS 编译安装器（安装器图标 + 快捷方式图标在 installer.nsi 里已配）
echo [5/5] 编译安装器
tools\nsis\makensis.exe installer.nsi
if errorlevel 1 ( echo [错误] NSIS 编译失败 & pause & exit /b 1 )

echo.
echo ============================================================
echo   完成：绿茵西语-1.0.0-x64.exe
echo ============================================================
pause
