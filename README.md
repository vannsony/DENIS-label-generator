# ĐENIS Label Generator

ISO/IEC 15434 QR labels (format 06, ANSI MH10.8.2 data identifiers) for frozen fish — Maison Denis.

**Version: v1.59 — 19 December 2026.** The app shows its version at the top right of the blue header.

This folder is the web version. It can be installed as an app in Chrome, Edge and Safari, and it works without internet once installed.

## Put it online with GitHub Pages (once, about 5 minutes)

1. Sign in at **github.com** → **+** (top right) → **New repository**.
   - Name: `denis-label-generator`
   - Visibility: **Public**. The free GitHub plan only publishes public repositories. Only the app is public: no labels, products or history are ever uploaded, because they stay on each computer.
   - Click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Drag in **everything in this folder**: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the **`icons` folder**. Then click **Commit changes**.
   Also create an empty file named **`.nojekyll`** (Add file → Create new file → name `.nojekyll` → Commit). It tells GitHub to publish the files as they are, which makes publishing faster and avoids builds that hang. It is included in this folder but may be hidden on a Mac.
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

## Languages

The app speaks 11 languages: English, French, Spanish (Latin America), Arabic (right to left), Korean, Japanese, Chinese (simplified), Russian, Portuguese, Dutch and Malayalam.

- **First opening:** a language screen asks *Choose your language* in all 11 languages, so no English is needed.
- **Changing it later:** the **globe button** at the top shows the current language code (EN, FR, AR…) and opens the same screen. Choose *English + language* (English shown smaller underneath) or *language only*.
- **Same choice as the inspection app:** when the label generator and the DENIS Container Loading Inspection app are opened from the same site (vannsony.github.io), the language chosen in one is preselected in the other.
- **Labels:** a second language can be printed on the label next to English (Print settings → second language on the label). Arabic, Asian and Malayalam text is drawn with the computer's own fonts (Windows: Nirmala UI; Android, iPhone, Mac: built in), so it prints on paper (PDF) and on Zebra-type printers (ZPL) alike.
- The Russian, Portuguese, Dutch and Malayalam texts are machine-assisted: have them checked by a native speaker.

## Good to know

- **Data stays on each device**, inside the installed app. Use the badge at the top left → **Back up my data** regularly. To copy products and settings to another computer, use **Restore a backup** there.
- **Desktop view on phones and tablets:** installed apps have no browser menu, so Chrome's “Desktop site” option is not available there. Use the **🖥 Desktop view** button at the top of the app instead (shown on phones and tablets only); tap it again to go back to the mobile layout.
- **Clearing the browser:** clearing “Cookies and site data” (Chrome) or “Website data” (Safari) erases the app's setup on that device. Untick that box when clearing, and keep a setup backup: **⚙ Setup → ⤓ Back up the setup**. If the app opens empty, it offers to restore the backup file.
- **Safari:** always use the installed app (Dock or home screen) rather than a normal Safari tab. Safari can erase data from websites that haven't been visited for 7 days, but it does not do this for installed apps.
- **Updating:** upload the new `index.html` to the repository, replacing the old one (**Add file** → **Upload files** → **Commit**). Each installed app picks up the new version the next time it's opened with internet. Products, lists and history are kept.
- **Team sharing:** the shared online database only exists in the claude.ai version. Each GitHub copy has its own data.
- **Updates ask first.** When a new version is published here, the installed app (and the web page) shows a pop-up with what changed. Choose **Update now** or **Later**; your data is kept either way. When publishing a new version, keep the version in `sw.js` (`VERSION = 'vX.XX'`) the same as the app, and add its row to the version history below: the pop-up reads both.
- **Zebra and other ZPL printers** receive the QR code as a ready-made picture, identical to the PDF, so every printer prints the same, readable code. Choose the right printer resolution (203, 300 or 600 dpi) in Print so the size is exact.
- **My label sizes.** Choose *Custom size…*, enter the width and length, and the size is kept as “W × L mm” in the stock list, in Setup and in Print. It stays after closing the app, is part of the setup backup, and can be removed with *Remove this size from “My label sizes”*.
- **Production period.** Setup → 4 · Additional fields → *Production period instead of production date*. The production date becomes free text everywhere (labels, lists, Excel paste) and the QR carries it as **9Z** (16D is then left out). Switching back restores the dates you had typed before.

## Printing on a Zebra printer

1. Install the free **Zebra Setup Utilities** on the Windows PC (zebra.com → Support → Printer software). It also installs the ZDesigner driver.
2. Connect the printer by USB or network, open Zebra Setup Utilities and add the printer.
3. Calibrate the labels once, and after each change of label roll: *Configure printer settings*, or hold the printer's FEED button until it blinks twice.
4. In the app: Print → Label printer → choose the label stock and the printer resolution (203 dpi on most models, 300 dpi on "-300" models), then **Download ZPL**.
5. Send the file: Zebra Setup Utilities → *Open communication with printer* → *Send file* → the `.zpl` file. Or print the label-size PDF with the ZDesigner driver at 100 % (Actual size).
6. Check the first label. If the print starts too high or to one side, set **Printer offset — top / left** (+ moves down / right) or a larger **Margin around the content** in Print (or in Setup step 3), and print again.

ZebraDesigner `.nlbl` files are not needed: the printer reads the ZPL file directly.

## Version history

| Version | Date | Changes |
|---|---|---|
| **v1.59** | 2026-12-19 | New order control in Setup step 1: a compact stepper (▲ · number · ▼) for each line, with no arrow where a line cannot move further; on computers a grip ⠿ lets you drag a line to its new place. The moved line flashes briefly |
| **v1.58** | 2026-12-19 | **Order of the lines on the label**: Setup step 1 has a column “Order on the label” with ▲ ▼ arrows for each printed line (fields that print on one line, like the product line, move together) and a *Standard order* button; on landscape labels the last three lines run full width under the QR. **Label printer margin and offset**: margin around the content (same on all sides, label stays centred) and printer offset top / left, in Print and in Setup step 3 (ZPL uses ^LT / ^LS). **Zebra guide** in Print: install Zebra Setup Utilities, calibrate, send the ZPL file |
| **v1.57** | 2026-12-19 | Setup step 1 lists the fields in the order they are printed on the label, top to bottom (top · middle · bottom above KEEP FROZEN · KEEP FROZEN line · bundle labels only). Additional fields ticked in step 4 appear at the place where they print (Exporter at the top). New **Finish setup** button at the bottom: it saves the setup, lists any “Always the same” field still without a value, offers a backup file, then opens the labels |
| **v1.56** | 2026-12-17 | The **order number** is now printed on the label (after Origin) when it is filled in. Before, it was only written in the QR code (K) |
| **v1.55** | 2026-12-16 | Bottom rows reversed: reading up from KEEP FROZEN, **Product** comes first, then **Production code**, then **Production date** (or period) |
| **v1.54** | 2026-12-16 | Standard field order on every label: **Exporter** first, then **Producer**, the other fields, and at the bottom (just above KEEP FROZEN) **Product**, **Production code**, **Production date** (or period). The quality is part of the product line (“Frozen sardine WR BQF, A grade”; nothing added for “-”) instead of its own row — the QR still carries it as 10Z. In landscape the QR keeps its size: the rows beside it share its height |
| **v1.53** | 2026-12-16 | **Product** and **Production code** now sit under the QR code with the full label width (first rows under the QR in portrait, full-width rows below it in landscape). New option in Setup → Additional fields: **Production period instead of production date** — free text such as “Week 48 2026”, written in the QR as **9Z** instead of 16D; the expiry date is then entered by hand. Storage temperature is on by default on new devices (−18 °C). New standard label stock **100 × 75 mm** |
| **v1.52** | 2026-12-16 | Setup step 3 now holds the complete print set-up for individual and bundle labels: paper sheet or label printer, label stock with **custom width and length**, custom grid (columns × rows), page margin, gap between labels, printer resolution, label orientation and second language on the label. Every custom label size you enter is remembered as a named stock in **My label sizes** (Setup and Print), and can be removed with one click |
| **v1.51** | 2026-12-16 | QR zone 15 % larger and the QR fills it (2-module white margin instead of 4). Zebra/ZPL: the QR is now sent as the exact same picture as the PDF (whole printer dots per module) instead of being rebuilt by the printer, which could make it unreadable. KEEP FROZEN is black text on white with a line above — no more black bar, saving ink. Label-printer preview shows rotated labels upright, with a note that they print turned 90° on the roll |
| **v1.50** | 2026-12-16 | Malayalam (മലയാളം) added as the 11th language: language screen, whole app, demo, install help, update pop-up and printed labels (*English + Malayalam* or Malayalam only). The demo's language list and the install note (updates now ask first) are updated in every language |
| **v1.49** | 2026-12-16 | Updates of the installed app now ask first: when a new version is published, the app keeps working on the current one and shows a pop-up with the new version number and what changed. **Update now** switches at once; **Later** keeps the current version and asks again at the next opening. Setup, products, lists and history are kept |
| **v1.48** | 2026-12-15 | Languages as in the DENIS Container Loading Inspection app: on first opening, a language screen asks “Choose your language” in all 10 languages (no English needed); a globe button with the language code (EN, FR, AR…) in the header reopens it at any time, with *English + language* or *language only*. On the same site, the language already chosen in the inspection app is preselected |
| v1.47 | 2026-12-03 | Quality: new locked choice **“-”** = no specific quality mark (printed on the label and written in the QR code as 10Z-) |
| v1.46 | 2026-12-03 | The storage panel (badge at the top left: install, back up, restore) always opens fully inside the window, on narrow windows and phones too |
| v1.45 | 2026-12-03 | Setup step 2 renamed **Your common product choices**: any combination of “Changes often” fields can be saved, every field optional (no more “product name and net weight required”). Picking a saved choice fills only the fields it holds; empty ones stay to be chosen on the label |
| v1.44 | 2026-12-03 | “Production lot” renamed **Production code (lot number)**. **Size** moved from the lot to the product (can be saved with products). New **Quality** field in the lot (P, A, B, C locked + add), printed on the label and in the QR code as 10Z. Saved product names are built automatically from the chosen fields (not typed). Setup step 3 shows a one-label preview of each preferred format, filled only with the values that are always the same |
| v1.43 | 2026-12-03 | Setup backup: **⤓ Back up the setup** saves the lists, kept fields, extra fields, products and label formats to a file; **⤒ Restore a setup backup** brings it back. When the app opens with no setup (new device, or browser data cleared) it offers to restore a backup. Setup warns (web and offline versions, every browser and device) that clearing the browser's cookies and site data erases the setup, with the steps for Chrome, Edge, Safari (Mac, iPhone/iPad) and Firefox |
| v1.42 | 2026-12-03 | Setup step 1: the “Value used” column is replaced by selectable choices. For a field that is always the same, tap the choice to use (highlighted in blue with ✓); until one is selected, the row is outlined in orange with a prompt |
| v1.41 | 2026-12-03 | Dark mode (phones and computers set to dark): Setup page, keep pins, icon key, cold-chain box and install window now readable. Wider month / temperature selects on phones |
| v1.40 | 2026-12-03 | **🖥 Desktop view** button on phones and tablets (installed app included): switches between the mobile layout and the full computer layout; remembered on each device |
| v1.39 | 2026-12-03 | Setup order: 1 choices and what stays the same (with a note that more fields can be added in step 4), 2 common products, 3 preferred formats, 4 additional fields (last). Net weight explained as “net weight of 1 labelled individual unit” |
| v1.38 | 2026-12-03 | **⚙ Setup** button at the top, in Basic and Advanced mode (no longer a tab). Setup reorganised: 1 fields on the label (now including “several units in one package”), 2 choices and what stays the same, 3 common products, 4 preferred formats. Saved products now hold only the fields that change often (fields that are always the same come from Setup); existing saved products keep working. Bundle labels marked “bundle loading only”. Picking a saved product on a bundle label fills its lot cards |
| v1.37 | 2026-12-03 | New **Setup** page (first tab in Advanced mode): choices in each list, “always the same” or “changes often” for each field with its value, additional fields, common products, and the preferred label format for individual and bundle labels (preselected each time those pages open) |
| v1.36 | 2026-12-02 | History: new **Jump to** button loads the printed labels back into the module they came from (individual label, individual list, individual bundle or bundle list) to check, change or print again. Unused serial number column removed |
| v1.35 | 2026-12-02 | Expiry date and storage temperature are off on first opening for everyone, including people who used an earlier version (switching them on again is kept). Label orientation available in Basic mode |
| v1.34 | 2026-12-02 | Scan check: an individual label with several units in one package is no longer read as a bundle label |
| v1.33 | 2026-12-02 | Web version: installable as an app (Chrome, Edge, Safari), works offline, backup and restore of data, install guide in 10 languages |
| v1.32 | 2026-12-02 | Expiry date (+18 months) and storage temperature (−18 °C) become optional fields, off by default. Optional fields available in Basic mode, folded shut |
| v1.31 | 2026-12-02 | A new installation starts with every field empty |
| v1.30 | 2026-12-02 | Required / empty / keep markers become small icons with explanations on hover, so they no longer cover field names |
| v1.29 | 2026-12-02 | Icons on the Advanced mode tabs |
| v1.28 | 2026-12-02 | Demo available in all 10 languages |
| v1.27 | 2026-12-02 | Guided demo of all modules and of the first set-up |
