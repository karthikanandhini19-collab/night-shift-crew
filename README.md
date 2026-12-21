# Tech Debt Night Crew (Omega Agent Team)

A robust Node.js project built with `@future-agi/omega-core`, `@future-agi/omega-sdk`, and `@future-agi/omega-memory` that implements an automated tech debt resolution night crew.

## Agents
- **Agent 1 (Inspector):** Scans the sample application in `src/` for code issues, code smells, or robustness risks, and picks one safe issue to fix.
- **Agent 2 (Fixer):** Applies the fix (using `tirion --prompt` / code patches), runs the test suite (`npm test`), and logs the result.

## Rules & Features
- **Crash-Safe Persistence:** Progress is saved to `runs/state.json` after every step so restarted processes never repeat finished work.
- **Timestamped Logs:** Every step logs detailed execution records to the `runs/` folder.
- **Morning Report:** Generates an honest morning report at `runs/morning-report.md`.
- **Sample App & Tests:** Located in `src/` with built-in unit tests.

---

## Setup Steps

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and set your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   *(Note: `.env` is listed in `.gitignore` and will never be committed).*

3. **Run the Tests:**
   ```bash
   npm test
   ```

4. **Run the Agent Team:**
   ```bash
   node src/night-crew.js
   ```

## License
MIT License. See [LICENSE](./LICENSE).
