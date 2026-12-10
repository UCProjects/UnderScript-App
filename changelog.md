# UnderScript App Changelog

## Unreleased
1. Plugins and the libraries they require can now use `await` without wrapping it in an async function
1. Added find in page: press Ctrl+F or pick Find in page from the right-click menu, then Enter or F3 for the next match
1. Fixed settings and saved decks sometimes looking reset: opening the app while it is already running now brings the open window forward instead of starting a second copy

## Version 1.7.2 (2026-11-29)
1. Fixed updates on macOS: the app downloads new versions again and installs them when you quit

## Version 1.7.1 (2026-11-12)
1. You can now install community plugins in the app: click a plugin's download link and the app shows an overview before it installs
1. Added a plugin manager: it opens when the app starts if you have plugins installed (disableable), from Manage plugins in the right-click menu, or with Ctrl+Shift+P
1. Added Home and Copy page address to the right-click menu (also Alt+Home and Ctrl+L), and the window title now shows the page you are on
1. Holding Shift while you right-click opens the app's menu on the Game and Spectate pages, where the game blocks it, so card info and cancelling an attack keep working on a plain right-click
1. F12 and Ctrl+Shift+I now bring DevTools forward when it is already open, and the right-click menu has an Open DevTools entry
1. Added support for Meta key on mac
1. Scripts are prevented from loading on the Cloudflare Challenge screen

## Version 1.6.1 (2026-10-03)
1. Fixed the remember me hint sometimes not showing on the sign in page
1. App update notes now show as a numbered list
1. The app version is logged to the console
1. The app now starts even if UnderScript can't be downloaded, and alerts you when it couldn't load it
1. Desktop notifications now work in the app

## Version 1.6.0 (2026-10-02)
1. Fixed Cloudflare blocking the sign in page
1. Updated Electron (Chromium 152)
1. UnderScript now downloads from GitHub releases and verifies the download
1. The app window is sandboxed, and UnderScript no longer runs with access to your computer
1. Links that open a new window are handled by the app again

## Version 1.5.5 (2024-08-12)
1. Fixed cloudflare (again)

## Version 1.5.4 (2023-07-10)
1. Fixed cloudflare captcha

## Version 1.5.2 (2023-03-18)
It's been 3 years since this app has needed an update, but the biggest thing is a bug fix thanks to script kiddies being naughty.
1. Fixed the ability to login with new captcha
1. Download new app version automatically and notify when a download has started
1. Automatically go to the sign in screen when you're logged out

## Version 1.4.1 (2020-03-07)
1. Hopefully fixed automated builds
1. Fixed a bug with tab on the SignIn page

## Version 1.4.0 (2020-03-06)
1. Can now update UnderScript without having to restart
1. URL's now open in browser
1. Remember Me now shows that it does something in the app

## Version 1.3.4 (2020-02-28)
1. Fixed node version (probably)

## Version 1.3.3 (2020-02-28)
### New Features
1. Zoom with CTRL+Scroll
### Bug Fixes
1. Fixed underscript bundler

## Version 1.2.0 (2020-12-31)
Happy New Year!
### New Features
1. App now updates automatically
1. Added right click menu
### Bug Fixes
1. Fixed underscript updater

## Version 1.1.5 (2020-12-25)
1. Start app on login page

## Version 1.1.0 (2020-12-24)
### New Features:
1. Open links in your browser (instead of in app)
1. Can now refresh with F5 or CTRL+R
1. Remember Me button does something amazing!
### Bug Fixes
1. Properly exit for errors

## Version 1.0.0 (2020-12-24)
1. Initial release
