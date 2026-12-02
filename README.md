# ĐENIS Label Generator

ISO/IEC 15434 QR labels (format 06, ANSI MH10.8.2 data identifiers) for frozen fish — Maison Denis.

**Version: v1.35 — 2 December 2026.** The app shows its version at the top right of the blue header.

This folder is the web version. It can be installed as an app in Chrome, Edge and Safari, and it works without internet once installed.

## Put it online with GitHub Pages (once, about 5 minutes)

1. Sign in at **github.com** → **+** (top right) → **New repository**.
   - Name: `denis-label-generator`
   - Visibility: **Public**. The free GitHub plan only publishes public repositories. Only the app is public: no labels, products or history are ever uploaded, because they stay on each computer.
   - Click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Drag in **everything in this folder**: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the **`icons` folder**. Then click **Commit changes**.
3. Go to **Settings** → **Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then click **Save**.
4. Wait 1–2 minutes and refresh the page. The link appears at the top:
   **`https://<your-github-name>.github.io/denis-label-generator/`**
   Share this link with the team.

## Install it as an app (each computer or tablet)

Open the link, then:

| Browser | How to install |
|---|---|
| **Google Chrome** (Windows / Mac) | Click the install icon at the right of the address bar (a screen with a down arrow) → **Install**. Or menu ⋮ → **Cast, save and share** → **Install page as app…** |
| **Microsoft Edge** (Windows / Mac) | Click **App available** in the address bar → **Install**. Or menu ⋯ → **Apps** → **Install this site as an app** |
| **Safari** (Mac, macOS Sonoma 14 or later) | Menu **File** → **Add to Dock…** → **Add** |
| **Safari** (iPhone / iPad) | **Share** → **Add to Home Screen** → **Add** |
| **Chrome** (Android) | Menu ⋮ → **Add to home screen** / **Install app** |

The same steps are inside the app, in 10 languages: **⤓ Install as an app** at the top, or the badge at the top left.

## Good to know

- **Data stays on each device**, inside the installed app. Use the badge at the top left → **Back up my data** regularly. To copy products and settings to another computer, use **Restore a backup** there.
- **Safari:** always use the installed app (Dock or home screen) rather than a normal Safari tab. Safari can erase data from websites that haven't been visited for 7 days, but it does not do this for installed apps.
- **Updating:** upload the new `index.html` to the repository, replacing the old one (**Add file** → **Upload files** → **Commit**). Each installed app picks up the new version the next time it's opened with internet. Products, lists and history are kept.
- **Team sharing:** the shared online database only exists in the claude.ai version. Each GitHub copy has its own data.

## Version history

| Version | Date | Changes |
|---|---|---|
| **v1.35** | 2026-12-02 | Expiry date and storage temperature are off on first opening for everyone, including people who used an earlier version (switching them on again is kept). Label orientation available in Basic mode |
| v1.34 | 2026-12-02 | Scan check: an individual label with several units in one package is no longer read as a bundle label |
| v1.33 | 2026-12-02 | Web version: installable as an app (Chrome, Edge, Safari), works offline, backup and restore of data, install guide in 10 languages |
| v1.32 | 2026-12-02 | Expiry date (+18 months) and storage temperature (−18 °C) become optional fields, off by default. Optional fields available in Basic mode, folded shut |
| v1.31 | 2026-12-02 | A new installation starts with every field empty |
| v1.30 | 2026-12-02 | Required / empty / keep markers become small icons with explanations on hover, so they no longer cover field names |
| v1.29 | 2026-12-02 | Icons on the Advanced mode tabs |
| v1.28 | 2026-12-02 | Demo available in all 10 languages |
| v1.27 | 2026-12-02 | Guided demo of all modules and of the first set-up |
