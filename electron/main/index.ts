import { app, BrowserWindow, shell, ipcMain, protocol } from "electron";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { update } from "./update";

const PROTOCOL = "liu";
const HOST = "liu.com";

const LOCATION = `${PROTOCOL}://${HOST}`;

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The built directory structure
//
// ├─┬ dist-electron
// │ ├─┬ main
// │ │ └── index.js    > Electron-Main
// │ └─┬ preload
// │   └── index.mjs   > Preload-Scripts
// ├─┬ dist
// │ └── index.html    > Electron-Renderer
//
process.env.APP_ROOT = path.join(__dirname, "../..");

export const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
export const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
export const VITE_DEV_SERVER_URL = false;

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, "public")
  : RENDERER_DIST;

// Disable GPU Acceleration for Windows 7
if (os.release().startsWith("6.1")) app.disableHardwareAcceleration();

// Set application name for Windows 10+ notifications
if (process.platform === "win32") app.setAppUserModelId(app.getName());

if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}

let win: BrowserWindow | null = null;
const preload = path.join(__dirname, "../preload/index.mjs");
const indexHtml = path.join(RENDERER_DIST, "index.html");

// 必须在 app.whenReady() 之前调用
protocol.registerSchemesAsPrivileged([
  {
    scheme: PROTOCOL,
    privileges: {
      standard: true,
      secure: true,
      bypassCSP: true,
      supportFetchAPI: true,
      corsEnabled: true,
    },
  },
]);

// 在应用准备就绪之前注册自定义协议
function registerCustomProtocols() {
  console.log("🚀 liu123 ~ 开始注册自定义协议");
  console.log("🚀 liu123 ~ RENDERER_DIST:", RENDERER_DIST);

  // 检查dist目录是否存在及其内容
  if (fs.existsSync(RENDERER_DIST)) {
    console.log("🚀 liu123 ~ dist目录存在");
    try {
      const files = fs.readdirSync(RENDERER_DIST);
      console.log("🚀 liu123 ~ dist目录内容:", files);

      // 检查assets目录
      const assetsPath = path.join(RENDERER_DIST, "assets");
      if (fs.existsSync(assetsPath)) {
        const assetFiles = fs.readdirSync(assetsPath);
        console.log("🚀 liu123 ~ assets目录内容:", assetFiles);
      } else {
        console.log("🚀 liu123 ~ assets目录不存在");
      }
    } catch (error) {
      console.error("🚀 liu123 ~ 读取目录失败:", error);
    }
  } else {
    console.log("🚀 liu123 ~ dist目录不存在");
  }

  protocol.handle(PROTOCOL, async (request) => {
    console.log("🚀 liu123 ~ protocol.handle ~ 收到请求:", request.url);

    const urlWithoutScheme = request.url.replace(LOCATION, "");

    if (urlWithoutScheme.includes("about")) {
      const filePath = path.join(RENDERER_DIST, "index.html");
      const data = fs.readFileSync(filePath);
      console.log(
        "🚀 liu123 ~ protocol.handle ~ 文件读取成功，数据长度:",
        data.length
      );

      // 根据文件类型设置正确的 Content-Type
      const contentType = getMimeType(filePath);
      console.log(
        "🚀 liu123 ~ protocol.handle ~ 设置Content-Type:",
        contentType
      );

      // 创建响应对象
      const response = new Response(data, {
        headers: {
          "Content-Type": contentType,
          "Access-Control-Allow-Origin": "*",
        },
      });
      return response;
    }
    try {
      // 获取URL中协议之后的部分，例如 'index.html' 或 'assets/index-BFFICt56.js'
      let url = urlWithoutScheme;

      console.log("🚀 liu123 ~ protocol.handle ~ 解析后的URL:", url);

      // 智能路径解析：处理各种可能的路径格式
      let filePath = path.join(RENDERER_DIST, url);

      console.log("🚀 liu123 ~ protocol.handle ~ 最终文件路径:", filePath);

      // 检查文件是否存在
      if (fs.existsSync(filePath)) {
        console.log("🚀 liu123 ~ protocol.handle ~ 文件存在，开始读取");

        // 使用同步读取，因为 protocol.handle 需要同步返回
        const data = fs.readFileSync(filePath);
        console.log(
          "🚀 liu123 ~ protocol.handle ~ 文件读取成功，数据长度:",
          data.length
        );

        // 根据文件类型设置正确的 Content-Type
        const contentType = getMimeType(filePath);
        console.log(
          "🚀 liu123 ~ protocol.handle ~ 设置Content-Type:",
          contentType
        );

        // 创建响应对象
        const response = new Response(data, {
          headers: {
            "Content-Type": contentType,
            "Access-Control-Allow-Origin": "*",
          },
        });

        console.log("🚀 liu123 ~ protocol.handle ~ 响应创建成功");
        return response;
      } else {
        console.log("🚀 liu123 ~ protocol.handle ~ 文件不存在:", filePath);
        // 如果文件不存在，返回404错误
        return new Response("File not found", { status: 404 });
      }
    } catch (error) {
      console.error("🚀 liu123 ~ protocol.handle ~ 发生错误:", error);
      return new Response("Internal Server Error", { status: 500 });
    }
  });

  console.log("🚀 liu123 ~ 自定义协议注册完成");
}

async function createWindow() {
  // 在创建窗口之前注册协议
  registerCustomProtocols();

  // 验证协议注册状态
  console.log("🚀 liu123 ~ 协议注册验证:", {
    appProtocol: protocol.isProtocolRegistered("app"),
  });

  console.log("🚀 liu123 ~ createWindow ~ 开始创建窗口");
  console.log(
    "🚀 liu123 ~ createWindow ~ 协议已注册状态:",
    protocol.isProtocolRegistered("app")
  );

  win = new BrowserWindow({
    title: "Main window",
    icon: path.join(process.env.VITE_PUBLIC, "favicon.ico"),
    webPreferences: {
      preload,
      // Warning: Enable nodeIntegration and disable contextIsolation is not secure in production
      // nodeIntegration: true,

      // Consider using contextBridge.exposeInMainWorld
      // Read more on https://www.electronjs.org/docs/latest/tutorial/context-isolation
      // contextIsolation: false,
    },
  });

  console.log("🚀 liu123 ~ createWindow ~ 窗口创建成功");

  win.loadURL(`${LOCATION}/about`);
  console.log("🚀 liu123 ~ createWindow ~ 开始加载URL: app://index.html");

  win.webContents.openDevTools();
  console.log("🚀 liu123 ~ createWindow ~ indexHtml:", indexHtml);

  // Test actively push message to the Electron-Renderer
  win.webContents.on("did-finish-load", () => {
    console.log("🚀 liu123 ~ createWindow ~ 页面加载完成");
    win?.webContents.send("main-process-message", new Date().toLocaleString());
  });

  // 添加加载失败的处理
  win.webContents.on(
    "did-fail-load",
    (event, errorCode, errorDescription, validatedURL) => {
      console.error("🚀 liu123 ~ createWindow ~ 页面加载失败:", {
        errorCode,
        errorDescription,
        validatedURL,
      });
    }
  );

  // Make all links open with the browser, not with the application
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https:")) shell.openExternal(url);
    return { action: "deny" };
  });
  console.log(
    "🚀 liu123 ~ createWindow ~ VITE_DEV_SERVER_URL:",
    VITE_DEV_SERVER_URL
  );

  // Auto update
  update(win);
}

function getMimeType(filePath: string) {
  const ext = path.extname(filePath).toLowerCase();
  const map = {
    ".html": "text/html",
    ".htm": "text/html",
    ".js": "application/javascript",
    ".mjs": "application/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".eot": "application/vnd.ms-fontobject",
    ".txt": "text/plain",
    ".xml": "application/xml",
    ".pdf": "application/pdf",
  };
  return map[ext as keyof typeof map] || "application/octet-stream";
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  win = null;
  if (process.platform !== "darwin") app.quit();
});

app.on("second-instance", () => {
  if (win) {
    // Focus on the main window if the user tried to open another
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.on("activate", () => {
  const allWindows = BrowserWindow.getAllWindows();
  if (allWindows.length) {
    allWindows[0].focus();
  } else {
    createWindow();
  }
});

// New window example arg: new windows url
ipcMain.handle("open-win", (_, arg) => {
  const childWindow = new BrowserWindow({
    webPreferences: {
      preload,
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  if (VITE_DEV_SERVER_URL) {
    childWindow.loadURL(`${VITE_DEV_SERVER_URL}#${arg}`);
  } else {
    childWindow.loadFile(indexHtml, { hash: arg });
  }
});
