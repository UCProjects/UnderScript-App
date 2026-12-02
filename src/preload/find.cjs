const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('findBar', {
  query: (text) => ipcRenderer.send('find:query', `${text}`),
  step: (forward) => ipcRenderer.send('find:step', forward === true),
  close: () => ipcRenderer.send('find:close'),
  onOpen: (callback) => ipcRenderer.on('find:open', (_, query) => callback(query)),
  onCount: (callback) => ipcRenderer.on('find:count', (_, label) => callback(label)),
});
