@echo off
chcp 65001 >nul
title 绿茵西语 - Windows 离线打包（不依赖 GitHub）
cd /d "%~dp0"

echo ============================================================
echo       绿茵西语  Windows 离线打包
echo       当 electron-builder 卡在下载时用这个
echo ============================================================
echo.

REM 检查 Node.js
where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 没有检测到 Node.js，请先安装 Node.js LTS 18 或更高版本。
  pause
  exit /b 1
)

REM 构建最新单文件 index.html
echo [1/3] 重建单文件 index.html
python build.py
if errorlevel 1 (
  echo [提示] Python 不可用，直接使用现有 index.html
)

REM 打应用主体包（win-unpacked）
echo [2/3] 生成应用主体
if not exist "dist\win-unpacked" mkdir "dist\win-unpacked"
copy /Y index.html "dist\win-unpacked\index.html" >nul
copy /Y main.js "dist\win-unpacked\main.js" >nul
copy /Y package.json "dist\win-unpacked\package.json" >nul
xcopy /E /Y /I build "dist\win-unpacked\build" >nul
if not exist "dist\win-unpacked\node_modules\electron\dist" (
  echo [提示] 尚未安装 Electron，请先运行 npm install
  echo.
  pause
  exit /b 1
)
xcopy /E /Y /I "node_modules\electron\dist\*" "dist\win-unpacked" >nul
if exist "node_modules\electron\dist\resources\default_app.asar" (
  copy /Y "node_modules\electron\dist\resources\default_app.asar" "dist\win-unpacked\resources\default_app.asar" >nul
)

REM 用随项目附带的 asar 工具打 app.asar
echo [3/3] 生成 app.asar 并用 NSIS 编译安装包
if not exist "dist\win-unpacked\resources" mkdir "dist\win-unpacked\resources"
node tools\make_asar.js
if errorlevel 1 (
  echo [错误] app.asar 生成失败
  pause
  exit /b 1
)
tools\nsis\makensis.exe installer.nsi
if errorlevel 1 (
  echo [错误] NSIS 编译失败
  pause
  exit /b 1
)

echo.
echo ============================================================
echo       打包完成
echo       安装包：绿茵西语-1.0.0-x64.exe
echo ============================================================
echo.
explorer .
pause
