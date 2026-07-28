# CampusTag — QR Code Asset Registration & Recovery System

A final year project: a QR-based system that lets students, lecturers, and
non-teaching staff register personal items (laptops, phones, tabs) and
generate a scannable tag. Anyone who finds a lost/stolen item can scan the
tag and see how to return it to its owner.

Built with plain **HTML, CSS and JavaScript** — no framework, no build
step, **no external accounts or services required**. It stores data in the
browser's local storage, so you can unzip it and run it immediately.

---

## ⚠️ Important limitation — read this first

This version stores everything in **your browser's local storage only**.
That means:

- Registering an item and viewing/updating it **on the same computer,
  same browser** works fully — form → generate tag → scan → view → update.
- If someone scans your QR code **on a different device**, it will not
  find the record, because the data never left your browser.

This is intentional for now — it's the simplest possible way to build,
demo, and test the full flow with zero setup, which is great for early
development and for showing your supervisor the concept working end to
end. For real campus-wide use — where a security guard's or classmate's
phone actually needs to look up someone else's item — you'd eventually
connect it to a shared database (Firebase, Google Sheets, Supabase, etc.).

**Good news:** the code is already organised so this upgrade is small, not
a rewrite. All data operations go through one file, `js/data.js`
(`saveItem`, `getItem`, `updateItem`, `deleteItem`, `listItems`). To move
to a real backend later, you only need to rewrite the insides of those
five functions to talk to your chosen service — nothing in `register.js`,
`item.js`, or `admin.js` needs to change. I'm happy to help with that swap
whenever you're ready.

## How it works

1. **Register** (`register.html`) — fill in owner + item details and set a
   4-digit PIN. This generates a unique item ID and a QR code pointing to
   `item.html?id=...`.
2. **Tag it** — download the QR code image and (in a real deployment)
   print and stick it on the device.
3. **Scan to view** (`item.html`) — shows item status, owner contact, and
   a "Found this item" button. Owners can use their PIN to mark the item
   lost, mark it recovered, or delete it.
4. **Admin dashboard** (`admin.html`) — a single password (set in
   `js/admin.js`, default `admin1234` — change this) unlocks a searchable
   table of every item registered in this browser.

## Project structure

```
qr-asset-recovery/
├── index.html          landing page + item lookup by ID
├── register.html         registration form + generated QR tag
├── item.html              page shown when a tag is scanned / looked up
├── admin.html             admin login + records dashboard
├── css/style.css
└── js/
    ├── data.js              local storage data layer (swap this out later)
    ├── utils.js
    ├── register.js
    ├── item.js
    └── admin.js
```

## Run it locally

Just open `index.html` in your browser — double-click the file, or drag
it into a browser window. That's it, no server needed.

(If double-clicking causes issues with file paths, you can also serve the
folder with `python3 -m http.server 8000` and visit
`http://localhost:8000` — but for this local-storage version it isn't
required.)

## Deploy free on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a
   branch`, branch `main`, folder `/ (root)`. Save.
4. GitHub gives you a URL like
   `https://yourusername.github.io/your-repo-name/`.

Remember: once deployed, the local-storage limitation still applies —
each visitor's browser has its own separate storage.

## Change the admin password

Open `js/admin.js` and change this line near the top:

```js
const ADMIN_PASSWORD = "admin1234";
```

This is a basic lock suitable for a class demo, not real security — since
this is a static site, anyone could view the source and see the password.
A proper login (with hashed passwords on a real server) is one of the
things a real backend upgrade would fix.

## Ideas for extending it (good for your project's "future work" section)

- Connect a real shared database (Firebase, Google Sheets, Supabase) so
  scans work across devices — see the note above on `js/data.js`.
- Send the owner an email/SMS notification automatically when their item
  is reported found (e.g. via EmailJS).
- Tie `ownerId` to your institution's actual student/staff portal.
- Add photo upload for items.
- Generate a printable PDF sheet of multiple tags at once for bulk
  rollout during matriculation/orientation week.
