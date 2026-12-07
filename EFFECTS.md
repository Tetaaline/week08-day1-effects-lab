# Part A — Pure calculation, event handler, or Effect?

| Example | Type | Why |
| --- | --- | --- |
| Filtering a list of tasks by a search word | Pure calculation | It only turns props/state into a new value, so it can be worked out during render. No Effect needed. |
| Working out `price * qty` | Pure calculation | Same inputs always give the same answer, and nothing outside the component changes. |
| Submitting a form | Event handler | It happens because the user clicked or pressed Enter, so it belongs in `onSubmit`, not in an Effect. |
| Setting `document.title` from state | Effect | It changes something outside React (the browser tab) and must stay in sync with state after each render. |
| Listening for window resize | Effect | It connects to the browser window, and the listener must be removed (cleanup) when the component goes away. |
| Saving a note to localStorage whenever it changes | Effect | It syncs state to an outside system (browser storage) after the note changes. |
