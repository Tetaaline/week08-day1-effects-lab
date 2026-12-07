# Effects Lab

Class session: Week 8, Day 1 (Monday): useEffect, Side Effects & Component Lifecycle

## What it does

- **Part A:** [EFFECTS.md](EFFECTS.md) sorts six examples into pure calculation, event handler or Effect.
- **TitleMirror:** a text box whose trimmed text becomes the browser tab title ("Effects Lab" when it is empty).
- **SavedNote:** a textarea that loads from localStorage once (lazy `useState` with `try/catch`) and saves on every change. It has a **Clear saved note** button.
- **LiveClock:** a clock that ticks every second with `setInterval` and stops with `clearInterval`. The **Show/Hide clock** button lets you watch the setup and cleanup logs in the console.
- **WindowWidth:** shows the window width and updates on resize. The listener is removed in the cleanup.

## The five tests

1. **Why does the title change without a DOM query in render?** The component only renders JSX. The `useEffect` runs **after** React updates the page, and it sets `document.title`. That happens every time `title` changes, so render stays pure and I never touch the DOM inside it.
2. **Proof the note survives a refresh:** type a note, refresh the page and it's still there. In DevTools → **Application** → **Local Storage**, the `effects-lab-note` key holds the text. The lazy `useState(() => …)` reads it back on the first render.
3. **Why must the interval stop when the clock is hidden?** If it isn't cleared, the timer keeps running in the background and keeps calling `setNow` for a component that no longer exists. That wastes work and leaks memory, and showing and hiding again would stack up extra timers. The cleanup `clearInterval` stops it. Click **Hide clock** and the console shows "interval cleared".
4. **What does StrictMode do in development?** It mounts each component, unmounts it, then mounts it again, so Effects run setup → cleanup → setup. That's why the console shows "interval started", "interval cleared", "interval started" when the page loads. It helps find Effects with missing cleanup, and it only happens in development, not in the production build.
5. **Which Effects rerun when unrelated state changes?** None of them. Each Effect only reruns when something in its dependency array changes: TitleMirror only when `title` changes, SavedNote only when `note` changes. LiveClock and WindowWidth have `[]`, so they run once when they appear. Typing a note does not rerun the title Effect.

## The three dependency-array forms

| Form | When the Effect runs | Example here |
| --- | --- | --- |
| No array: `useEffect(fn)` | After **every** render | Not used. It would run far too often for these widgets. |
| Empty array: `useEffect(fn, [])` | Once after the first render; cleanup when the component is removed | LiveClock interval, WindowWidth resize listener |
| With values: `useEffect(fn, [title])` | After the first render and whenever one of those values changes | TitleMirror `[title]`, SavedNote `[note]` |

## How to run

```bash
npm install
npm run dev
```

Open the browser console to see the clock's setup and cleanup messages.

## Author

Teta Aline
