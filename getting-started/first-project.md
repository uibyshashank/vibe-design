# Your First Project

In this 15-minute walkthrough, you will run a starter interface locally, inspect it in Chrome, make a small design change with AI (or manually), and understand how to bring it into Figma.

## Option A: Zero-Setup (Vanilla HTML/CSS/JS)

1. Open the folder `starter-kits/vanilla-html-css/` on your computer.
2. **Right-click `index.html` -> Open With -> Google Chrome** (if Chrome is already your default browser, you can double-click it).
3. You now have a working, accessible interface with design tokens, buttons, a form, a modal, and toast notifications!

## Option B: Primary Starter (React + TypeScript + Tailwind CSS)

If you have never used a Terminal before, `cd` simply means **"change directory"** (open a folder), and `npm` is the tool that downloads the libraries this project needs.

1. Open your Terminal app and navigate into the React starter folder:
   ```bash
   cd starter-kits/react-typescript
   ```
   *(Tip: On Mac or Windows, you can also type `cd ` with a space, then drag the `react-typescript` folder from Finder/Explorer into the Terminal window and press Enter.)*
2. Install the project's dependencies (libraries like React and Lucide icons):
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Terminal will print a local address (usually `http://localhost:5173`). Hold `Cmd` (Mac) or `Ctrl` (Windows) and click that link to open it in **Google Chrome**.
5. **When you are finished:** Return to Terminal and press `Ctrl + C` to stop the local server cleanly.

## Step 2: Inspect in Chrome (Browser Validation)

1. Resize your Chrome window from wide (desktop) to narrow (mobile) to see how the layout adapts.
2. Press `Tab` on your keyboard repeatedly. Notice the clear focus ring moving through links, buttons, and form inputs.
3. Click the buttons to trigger loading, success, error, and toast states.

## Step 3: Make Your First Design Change

Open your AI coding agent (such as Google Antigravity) in this project and try a clear, specific prompt:

> "In `starter-kits/react-typescript`, update the primary accent colour token to a deep teal (`#0F766E`) with accessible hover and focus states, and verify contrast meets WCAG AA (>= 4.5:1)."

Refresh Chrome (or watch it hot-reload automatically) to see your change live.

## Step 4: Bring It into Figma (Optional)

Once your layout looks right in Chrome, follow the [Chrome-to-Figma Guide](../methodology/chrome-to-figma.md) to capture your `localhost` page into Figma for further visual refinement.

## Next Steps

- Follow your [Learning Path](../learning-paths/README.md).
- Explore the [11-Stage Methodology](../methodology/end-to-end-workflow.md).
