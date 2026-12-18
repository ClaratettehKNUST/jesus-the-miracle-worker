# Jesus the Miracle Worker

> *Discover His Miracles. Experience His Love. Find Hope in Him.*

A responsive Christian educational website, built as a Web Development Capstone Project, that teaches visitors about the miracles of Jesus Christ through Bible stories, scripture references, inspirational lessons and a prayer request form.

## Project Description

The site has three pages:

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Hero section, welcome introduction, four featured miracles, a Bible verse (Hebrews 13:8), why the miracles matter, an About Clara Tetteh section with her portrait and biography, and links to the other pages. |
| Miracles | `miracles.html` | Six miracles, each with a historical painting, title, short summary of the biblical account, Bible reference and a lesson for today. |
| Prayer & Contact | `contact.html` | An invitation to share prayer requests and a validated prayer request form. |

**About the form:** this is a frontend-only project. The prayer request form is a **demonstration**. It validates input in the browser but does **not** send, email or store anything. This is stated clearly on the page and in the success message. To make it work for real, connect a backend such as [Netlify Forms](https://docs.netlify.com/forms/setup/).

## Features

- A calm, editorial ministry design: deep navy, warm ivory and champagne gold, Cormorant Garamond headings, thin gold rules and hairline borders instead of heavy shadows. Motion is kept to a minimum: a gentle fade-in of the artwork and a very slight zoom when you hover over a miracle painting. Both, along with smooth scrolling, are switched off for visitors who prefer reduced motion. There is no bouncing, flashing or spinning.
- Responsive layout for desktop, tablet and mobile (CSS Grid and Flexbox, three media query breakpoints).
- **JavaScript feature 1: mobile navigation menu.** A hamburger button opens and closes the menu on small screens. It updates `aria-expanded` and `aria-label`, works with Enter and Space, closes with Escape, and closes when you click outside it.
- **JavaScript feature 2: prayer form validation.** Checks required fields, email format, the 10–1000 character message length and the consent checkbox. Shows an error message under each invalid field, moves focus to the first problem and blocks invalid submission. A live character counter (for example `42 / 1000`) turns red if the request is too long. A valid submission shows a gold-accented success message greeting the visitor by the name they typed ("Thank you, Ama!"), and makes clear that the request has not been sent, emailed or stored. Nothing is ever transmitted: the form has no `action`, the script blocks the real submit and makes no network or storage calls.
- **JavaScript feature 3 (optional): back-to-top button** that appears after you scroll down.
- **About Clara Tetteh (homepage).** The website creator's portrait sits beside her biography on desktop and stacks above it on tablet and mobile.
- **JavaScript feature 4 (optional): artwork fade-in.** Uses `IntersectionObserver` to fade each painting in as it scrolls into view. If JavaScript is off or reduced motion is set, the images simply show normally.
- Accessibility: semantic HTML (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), a skip link, a logical heading order, alt text on every image, a label for every form field, `aria-current` on the active page, visible focus outlines, high-contrast colours and support for reduced motion.
- Historical paintings of the miracles (Rembrandt, El Greco, Juan de Flandes and others) from Wikimedia Commons. All are public domain or CC0, stored locally in `images/`, and each one has a short caption. They are artistic interpretations, not photographs. The source, artist and licence of every image are listed in [`IMAGE-CREDITS.md`](IMAGE-CREDITS.md).
- A discreet "Website created by" credit in every page footer, with email (`mailto:`) and phone (`tel:`) links.
- Scripture quotations are from the New International Version (NIV), with references.

## Technologies Used

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript (no frameworks or libraries)
- Google Fonts: Cormorant Garamond and Lato. If you are offline, the site falls back to Georgia and Arial.

## Project Structure

```
jesus-miracle-worker/
├── index.html          # Homepage
├── miracles.html       # Six miracles of Jesus
├── contact.html        # Prayer request form
├── favicon.ico         # Browser tab icon (16, 32 and 48 px)
├── favicon.svg         # Scalable tab icon for modern browsers
├── apple-touch-icon.png  # Home-screen icon for iPhone and iPad
├── css/
│   └── style.css       # All styles and responsive media queries
├── js/
│   └── script.js       # Mobile nav, form validation, back-to-top, image fade-in
├── images/             # Historical paintings and the creator's own photos (see IMAGE-CREDITS.md)
│   ├── jesus-teaching-galilee.jpg
│   ├── water-into-wine.jpg
│   ├── healing-blind-man.jpg
│   ├── feeding-five-thousand.jpg
│   ├── walking-on-water.jpg
│   ├── calming-the-storm.jpg
│   ├── raising-lazarus.jpg
│   ├── clara-tetteh.jpg              # Portrait of the website creator
│   └── original-illustrations/   # Earlier SVG artwork, kept for reference (not used)
├── IMAGE-CREDITS.md    # Source, artist and licence of every image
└── README.md
```

All file paths are relative, so the site works when opened locally and after deployment.

## Running Locally

**Option 1: open the file.** Double-click `index.html` to open it in your web browser.

**Option 2: run a local server (recommended).** In a terminal, from the project folder, run one of these:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then go to <http://localhost:8000> (or the address that `npx serve` prints).

## Uploading to GitHub

1. Sign in at <https://github.com> and click **New repository**. Name it `jesus-miracle-worker`, keep it **Public**, and **don't** add a README (this project already has one).
2. In a terminal, from the project folder:

```bash
git init
git add .
git commit -m "Initial commit: Jesus the Miracle Worker website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/jesus-miracle-worker.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

**Without the command line:** open the new repository on GitHub, click **uploading an existing file**, drag in every file and folder, then click **Commit changes**.

## Deploying to Netlify

**Option A: from GitHub (recommended, updates automatically)**

1. Sign in at <https://app.netlify.com> (you can sign in with GitHub).
2. Click **Add new site → Import an existing project → GitHub**.
3. Choose the `jesus-miracle-worker` repository.
4. Leave **Build command** empty and set **Publish directory** to `.` (the project root).
5. Click **Deploy**. Netlify gives you a live URL such as `https://your-site-name.netlify.app`.

**Option B: drag and drop**

1. Go to <https://app.netlify.com/drop>.
2. Drag the whole project folder onto the page. The site goes live in a few seconds.

**Optional: make the prayer form work for real with Netlify Forms.** Add `name="prayer-request" method="POST" data-netlify="true"` to the `<form>` tag, and change the submit handler in `js/script.js` to send the form data with `fetch` instead of only showing the demonstration message. Update the notice on the page once requests are actually delivered.

## Testing Checklist

- [x] All three pages load, and every navigation link works.
- [x] CSS and JS load on every page (relative paths).
- [x] The favicon loads on every page, with no console errors.
- [x] Every image has meaningful `alt` text and loads from the local `images/` folder.
- [x] The creator email and phone links in the footer use `mailto:` and `tel:`.
- [x] Every form field has a connected `<label>`.
- [x] The mobile menu opens and closes with mouse, keyboard and Escape, and `aria-expanded` updates.
- [x] The form rejects empty fields, an invalid email, a missing category, a short request (under 10 characters), an overlong request (over 1000 characters) and an unticked consent box, and accepts valid input.
- [x] The success message greets the visitor by the name they typed (tested with several names, extra spaces and HTML characters, which are shown as plain text).
- [x] Using the form makes no network requests and saves nothing (no cookies, local storage or URL data).
- [x] No horizontal scrolling at 375px, 768px or 1280px wide.
- [x] The About Clara portrait sits beside the biography at 1280px and stacks above it at 768px and 375px.
- [x] With reduced motion set, there is no fade-in or hover zoom.

## Credits

- Bible references: the Gospels of Matthew, Mark and John. Quotations are from the Holy Bible, New International Version® (NIV).
- Images: historical paintings from Wikimedia Commons, all public domain or CC0. The portrait on the homepage is Clara Tetteh's own photograph and is not public domain. Full details are in [`IMAGE-CREDITS.md`](IMAGE-CREDITS.md).
- Website designed and created by Clara Tetteh, Website Designer & Creator. Email: claratetteh158@gmail.com. Phone: 059 953 0631.
- Fonts: Google Fonts (Open Font License).

© 2026 Jesus the Miracle Worker. Student capstone project.
