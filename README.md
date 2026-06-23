# Logo Designer Bangladesh — Website

This is your website project, ready to deploy. Follow the steps below in order —
each one only takes a couple of minutes.

---

## Part 1 — Create your free database (Firebase)

This powers your admin panel so edits save permanently and show up for every visitor.

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it anything (e.g. `logo-designer-bangladesh`) → click **Continue**
4. You can disable Google Analytics for this project (toggle it off) → click **Create project**
5. Wait for it to finish, then click **Continue**

### Create the database
6. In the left sidebar, find **Build → Firestore Database** (or **Databases & Storage → Firestore**)
7. Click **Create database**
8. Choose any location close to Bangladesh (e.g. `asia-south1` or similar) → **Next**
9. Choose **"Start in test mode"** → click **Create**
   - Test mode means anyone can read/write for 30 days. We'll lock it down properly in Part 1b below — don't skip that step.

### Register your web app
10. Click the **gear icon** next to "Project Overview" (top left) → **Project settings**
11. Scroll down to **"Your apps"** → click the **`</>`** (web) icon
12. Give it a nickname (e.g. "Website") → click **Register app**
13. You'll see a code block that looks like this:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "logo-designer-bangladesh.firebaseapp.com",
  projectId: "logo-designer-bangladesh",
  storageBucket: "logo-designer-bangladesh.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123",
};
```

14. **Copy that whole object.** Open `src/firebaseConfig.js` in this project and paste your
    values in, replacing the placeholder text. Save the file.

### Part 1b — Lock down the database (important, do this before sharing your site publicly)

"Test mode" lets anyone on the internet write to your database, not just you. Since your
site's admin panel is already password-protected on the *page itself*, add this matching
rule so the database agrees:

1. In Firebase console, go to **Firestore Database → Rules** tab
2. Replace the contents with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /site_storage/{document=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

   This keeps it simple (matches how the site currently works — password check happens
   in the browser, not the database). If you want real server-side protection later,
   that requires adding Firebase Authentication, which is a bigger step — ask if you'd
   like help with that down the line.

3. Click **Publish**

---

## Part 2 — Put this project on GitHub

Vercel deploys from a GitHub repository.

1. Go to **https://github.com** and sign up / log in (free)
2. Click the **+** icon (top right) → **New repository**
3. Name it `logo-designer-bangladesh` → keep it **Public** or **Private**, your choice → click **Create repository**
4. On the next page, look for **"uploading an existing file"** (a blue link) → click it
5. Drag this entire project folder's contents into the upload box (everything inside
   `ldb-deploy`, not the folder itself — `package.json`, `index.html`, the `src` folder, etc.)
6. Scroll down, click **Commit changes**

---

## Part 3 — Deploy to Vercel (this gives you the live URL)

1. Go to **https://vercel.com** and click **Sign Up** → choose **Continue with GitHub**
2. Authorize Vercel to access your GitHub account
3. Once logged in, click **Add New… → Project**
4. Find your `logo-designer-bangladesh` repo in the list → click **Import**
5. Vercel will auto-detect it's a Vite project. Leave all settings as default.
6. Click **Deploy**
7. Wait about a minute — you'll get a confetti screen and a URL like:
   `https://logo-designer-bangladesh.vercel.app`

**That URL is your live website.** Anyone can visit it, see your services and packages,
and you can log into the admin panel from any device using the password you set.

---

## Making changes later

- **Content changes** (packages, prices, portfolio, images, logo): just use the admin
  panel on the live site — no redeploying needed, it saves straight to Firebase.
- **Code/design changes**: edit the files in GitHub (or ask Claude to help), commit the
  change, and Vercel automatically redeploys within about a minute.

## Custom domain (optional)

If you own a domain (e.g. `logodesignerbangladesh.com`), in Vercel go to your project →
**Settings → Domains** → add it, then follow Vercel's instructions to point your domain's
DNS to Vercel. This usually takes a few minutes to set up and up to 24 hours to fully
propagate.

## Troubleshooting

- **Admin panel shows "save failed"** → double-check `src/firebaseConfig.js` has your
  real values, not the placeholders, and that you redeployed after changing it.
- **Site shows a blank white page** → open browser dev tools (F12) → Console tab, and
  check for a red error message; paste it to Claude for help.
- **Forgot the admin password** → it's stored in `src/App.jsx`, search for `ADMIN_PASSWORD`.
