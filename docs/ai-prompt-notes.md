# AI Tool Usage Notes

Claude (Anthropic) was used throughout development for scaffolding, feature implementation, debugging, and documentation. Below are the three most significant prompts used, along with how the output was handled.

---

### 1. Initial project scaffold and requirements specification

**Prompt:**
I want you to buid this project with me...here are all the requirements from the company..read them carefully...you can't miss any of them.

now here are my requirements...
we will use react+nodejs+fastapi (if needed)...for storage json file...

1. in the submission form make most of them required from the pdf..and some more options that will not be required
2. add some advanced crud functions alongside the given ones...
3. we will have a homepage first which will ask to log in or signup..for authentication data please save in a json file to have track for the user...
4. the design should be very professional, light themed..no stickers and all
5. there should be a navigation bar to navigate through pages
6. also we will add dark and light mode
7. in the country selection drop down make the dropdown scrolable and add all 52 gggi countries...and instead of only choose a country..make it something like this....find you gggi member country from the list something like this

if you understood everything...
then first I want you to tell me the folder structure...
create gitignore
readme file (visually excelent)
virtual envirement
requirements.txt
and all the other project kikcoffs."

**Outcome:** Used largely as-is for the initial architecture, with one deliberate deviation flagged and accepted: Claude proposed React + Vite instead of Create React App (since the requested virtual environment and `requirements.txt` only made sense for a Python/FastAPI backend, not a Node backend) — this was reviewed and kept rather than blindly applied.

---

### 2. Interactive UX upgrade for the submission and list pages

**Prompt:**
> "Build the pages after login exactly like this, and don't make the UI plain — add interactivity: a popup that blocks submission on empty required fields (with a shake effect), a live character counter under the summary field, a Google-sign-in-style scrollable country dropdown for all GGGI countries, and an advanced filter for searching proposals."

**Outcome:** Used as-is for the interaction patterns (shake-on-error modal, live counter, searchable country picker, multi-field advanced filter), but Claude corrected one assumption in the request: the assignment PDF specifies a *character* limit for the summary field, not a word count, so the counter was implemented against the exact spec rather than the phrasing used in the prompt. Claude also flagged and corrected the assumed country count (52 vs. the actual current GGGI membership of 54) by checking GGGI's official published list rather than using the number as given.

---

### 3. Debugging a live production-style bug from a browser console log

**Prompt:**
> "If I click submit everything goes blank" — followed by pasting the full browser console output after being asked to check DevTools.

**Outcome:** Not a code-generation prompt but a debugging session — Claude traced the console trace to its root cause (a FastAPI 422 validation error, which returns an array of error objects, being rendered directly as a React child) rather than guessing, then reproduced the exact failure with a raw API call before shipping a fix. The fix (a shared `getErrorMessage` helper, plus normalizing empty optional fields to `null` before submission) was applied as generated after being verified against the reproduced error, not accepted blind.

---

## General approach

Throughout the project, Claude's output was tested before being handed over wherever practical — running real signup/login/CRUD requests against the FastAPI backend via `TestClient`, and running `npm run build` after every frontend change — rather than assuming generated code worked. Several outputs were corrected or overridden based on verification (the country count, the Vite vs. CRA choice, and the character-vs-word-count clarification above are the clearest examples).