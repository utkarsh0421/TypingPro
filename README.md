# TypeMaster - Typing Practice App

A modern, responsive typing practice application built with vanilla HTML, CSS, and JavaScript.

## Features

- **Multiple Modes**:
  - ⏱️ **Timed Mode**: Race against the clock (60 seconds).
  - ♾️ **Practice Mode**: Type at your own pace with adjustable word counts (10, 25, 50, 100).
- **Difficulty Levels**:
  - **Easy**: Common English words.
  - **Medium**: Technical and descriptive text.
  - **Hard**: Code snippets (JavaScript) and complex concepts.
- **Dynamic Content**: Randomly generated text based on difficulty and word count.
- **Real-time Stats**: Live tracking of WPM (Words Per Minute), Accuracy, and Time.
- **Theme System**: 🌙 Dark (default) and ☀️ Light modes.
- **Responsive Design**: Works on desktop and mobile.

## How to Run Locally

Simply open the `index.html` file in your web browser.

Or, if you have Node.js installed, you can run a local server:

```bash
npx serve .
```

## How to Deploy for Free

Since this is a static web application (HTML/CSS/JS only), you can deploy it for free on many platforms. Here are the top 3 recommended methods:

### Option 1: Vercel (Recommended)
1. Go to [vercel.com](https://vercel.com) and sign up.
2. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Run the deploy command in your project folder:
   ```bash
   vercel
   ```
4. Follow the prompts (hit Enter for defaults).
5. You'll get a production URL (e.g., `https://typingpro.vercel.app`).

### Option 2: Netlify Drop (Easiest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop your project folder (`Typing App`) onto the page.
3. Your site will be live instantly!

### Option 3: GitHub Pages
1. Create a new repository on GitHub.
2. Push your code to the repository.
3. Go to **Settings** > **Pages**.
4. Under **Source**, select `Deploy from a branch` and choose `main` (or `master`).
5. Click **Save**. Your site will be live at `https://<username>.github.io/<repo-name>`.
