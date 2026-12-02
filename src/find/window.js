import { app, WebContentsView } from 'electron';
import path from 'path';
import { countLabel, findBarBounds } from './bounds.js';

const queryLimit = 1000;

export function createFindBar(win) {
  const page = win.webContents;
  let view;
  let ready;
  let shown = false;
  let query = '';
  let request;

  function place() {
    if (view) view.setBounds(findBarBounds(win.getContentBounds()));
  }

  function send(channel, ...args) {
    if (view && !view.webContents.isDestroyed()) view.webContents.send(channel, ...args);
  }

  function search(forward = true, findNext = true) {
    if (!query) {
      request = undefined;
      page.stopFindInPage('clearSelection');
      send('find:count', '');
      return;
    }
    request = page.findInPage(query, { forward, findNext });
  }

  page.on('found-in-page', (_, result) => {
    if (!shown || result.requestId !== request) return;
    const label = countLabel({ active: result.activeMatchOrdinal, matches: result.matches });
    if (label) send('find:count', label);
  });

  function create() {
    view = new WebContentsView({
      webPreferences: {
        partition: 'find-bar',
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
        preload: path.resolve(app.getAppPath(), 'src', 'preload', 'find.cjs'),
      },
    });
    view.setBackgroundColor('#00000000');
    view.setVisible(false);
    win.contentView.addChildView(view);

    const contents = view.webContents;
    contents.session.setPermissionRequestHandler((_, __, callback) => callback(false));
    contents.on('will-navigate', (event) => event.preventDefault());
    contents.setWindowOpenHandler(() => ({ action: 'deny' }));
    contents.ipc.on('find:query', (_, text) => {
      if (typeof text !== 'string') return;
      query = text.slice(0, queryLimit);
      search();
    });
    contents.ipc.on('find:step', (_, forward) => step(forward === true));
    contents.ipc.on('find:close', () => close());

    win.on('resize', place);
    return contents.loadFile(path.resolve(app.getAppPath(), 'src', 'find', 'find.html'));
  }

  async function open() {
    ready ??= create();
    await ready;
    place();
    shown = true;
    view.setVisible(true);
    view.webContents.focus();
    send('find:open', query);
    if (query) search();
  }

  function step(forward) {
    if (!shown || !query) {
      open().catch(console.error);
      return;
    }
    search(forward, false);
  }

  function close() {
    if (!shown) return;
    shown = false;
    request = undefined;
    view.setVisible(false);
    page.stopFindInPage('keepSelection');
    page.focus();
  }

  page.on('did-navigate', close);

  return {
    open: () => open().catch(console.error),
    step,
    close,
  };
}
