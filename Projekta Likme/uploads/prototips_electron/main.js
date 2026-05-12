// Projekta Likme - Electron galvenais process
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1280,
    minHeight: 800,
    backgroundColor: '#0A121A',
    title: 'Projekta Likme - Prasību Inženierijas Spēle',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, 'src', 'index.html'));

  // Atvērt DevTools izstrādes laikā (var izkomentēt)
  // win.webContents.openDevTools();

  // Vienkāršota izvēlne
  const template = [
    {
      label: 'Spēle',
      submenu: [
        { label: 'Pārstartēt', accelerator: 'CmdOrCtrl+R', role: 'reload' },
        { type: 'separator' },
        { label: 'Iziet', accelerator: 'CmdOrCtrl+Q', role: 'quit' }
      ]
    },
    {
      label: 'Skats',
      submenu: [
        { label: 'Pilnekrāns', accelerator: 'F11', role: 'togglefullscreen' },
        { label: 'Tālummaiņa +', accelerator: 'CmdOrCtrl+=', role: 'zoomIn' },
        { label: 'Tālummaiņa -', accelerator: 'CmdOrCtrl+-', role: 'zoomOut' },
        { label: 'Atjaunot tālummaiņu', accelerator: 'CmdOrCtrl+0', role: 'resetZoom' }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
