/**
 * 绿茵西语 · Electron 主进程
 * 负责创建窗口、加载单文件应用、处理外链用系统浏览器打开。
 * 应用本体是完全离线的 index.html，主进程不联网、不注入任何脚本。
 */
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1120,
    height: 820,
    minWidth: 820,
    minHeight: 600,
    title: '绿茵西语',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    backgroundColor: '#f5f5f7',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      spellcheck: false,
      devTools: false
    }
  });

  // 加载本地单文件，完全离线
  win.loadFile(path.join(__dirname, 'index.html'));

  win.once('ready-to-show', () => {
    win.show();
    win.focus();
  });

  // 去掉默认菜单栏，界面更干净
  Menu.setApplicationMenu(null);

  // 所有外部链接（语篇原文来源）交给系统默认浏览器，不在应用内打开
  function openExternal(e, url) {
    if (/^https?:\/\//i.test(url)) {
      e.preventDefault();
      shell.openExternal(url).catch(() => {});
    }
  }
  win.webContents.on('new-window', (e, url) => openExternal(e, url));
  win.webContents.setWindowOpenHandler(details => {
    if (/^https?:\/\//i.test(details.url)) shell.openExternal(details.url).catch(() => {});
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url !== win.webContents.getURL()) openExternal(e, url);
  });
}

// 单实例锁：避免多开导致 localStorage 进度竞争
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(createWindow);
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
