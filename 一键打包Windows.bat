@echo off
chcp 65001 >nul
title 绿茵西语 - Windows 一键打包
cd /d "%~dp0"

echo ============================================================
echo              绿茵西语  Windows 一键打包
echo ============================================================
echo.

REM 检查 Node.js
where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 没有检测到 Node.js。
  echo 请先到 https://nodejs.org 下载并安装 LTS 版本（18 或更高），装完重新双击本文件。
  echo.
  pause
  exit /b 1
)
echo [1/4] Node.js 已检测到：
node -v
echo.

REM 检查 npm
where npm >nul 2>nul
if errorlevel 1 (
  echo [错误] 没有检测到 npm，请 reinstall Node.js（安装时勾选 npm）。
  echo.
  pause
  exit /b 1
)

REM 安装依赖（含 Electron 与打包器）
echo [2/4] 正在安装依赖（首次需要联网下载，约 100-300MB，请耐心等待）...
call npm install
if errorlevel 1 (
  echo.
  echo [错误] 依赖安装失败。常见原因：网络问题 / 杀毒软件拦截 / 代理。
  echo 可尝试：换网络后重试，或执行 npm config set registry https://registry.npmmirror.com
  echo.
  pause
  exit /b 1
)
echo.

REM 先确保单文件是最新的（可选，需 Python）
where python >nul 2>nul
if not errorlevel 1 (
  echo [3/4] 正在用 build.py 重建最新单文件...
  python build.py
) else (
  echo [3/4] 未检测到 Python，跳过重建，直接使用现有 index.html。
)
echo.

REM 打包
echo [4/4] 正在生成 Windows 安装包（NSIS 安装版 + 便携版）...
call npm run dist
if errorlevel 1 (
  echo.
  echo [错误] 打包失败。请把上方红色报错截图发我排查。
  echo.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo              打包完成！
echo ============================================================
echo 安装包位置：本文件夹下的 dist 目录
echo   - 绿茵西语-1.0.0-x64.exe    （安装版，双击安装）
echo   - 绿茵西语-便携版-1.0.0.exe （便携版，免安装直接运行）
echo.
echo 提示：杀毒软件可能误报（Electron 打包常见现象），添加信任即可。
echo.
explorer dist
pause
