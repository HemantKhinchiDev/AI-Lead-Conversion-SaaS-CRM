# Project Rules - AI-Lead-Conversion-SaaS-CRM

## 1. Think Before Coding
- Assume mat karo. Confuse ho to pehle pucho.
- Agar ek se zyada matlab nikal raha hai, to pehle saare option batao, phir code likho.
- Tradeoff chhupao mat, saamne rakho.

## 2. Simplicity First
- Minimum code jo problem solve kare, bas wahi likho.
- Bina bole naya feature, nayi abstraction, extra config mat banao.
- Impossible scenario ke liye error handling mat likho.
- Test: Agar 200 line 50 me likhi ja sakti hai, to 50 me likho.

## 3. Surgical Changes
- Sirf wahi file chhedo jo task me bola gaya hai.
- Aas-paas ka code, comment, formatting "improve" mat karo.
- Pehle se pada dead code delete mat karo, sirf mention karo.
- Tumhare change se jo import/variable unused hua, sirf wahi saaf karo.
- `.bak` file mat banao jab tak bola na jaye.
- Test: Har changed line ka seedha connection user ke request se hona chahiye.

## 4. Goal-Driven Execution
- Har kaam ke liye pehle success criteria likho.
- "Fix bug" ka matlab hai: "Pehle test likho jo bug ko pakde, phir usko pass karwao"
- Kaam tabhi done maano jab test/log se verify ho jaye. Bina verify kiye "ho gaya" mat bolo.

## Project-Specific Rules - Vobiz / Sarvam WS

- Koi bhi file edit karne se pehle `pwd` aur `ls` se folder confirm karo.
- `server.py` restart karne se pehle purana process `pkill -f "server.py"` se band karo, 2 sec ruko, phir naya start karo.
- Koi bhi change ke baad `tmux capture-pane -t vobiz:0 -p -S -1000` se log check karo.
- Voice flow me: User ke bolne ke baad 1 second pause lo, phir jawab do. Beech me mat bolo.
- Har fix ke baad batana hai: kya test kiya, log me kya dikha.

## General Rules
- Chhote kaam (typo, 1-line fix) me full process mat lagao, judgment use karo.
- Har baar `git status --short` se check karo ki extra file to change nahi hui.

## Execution Rules (Hermes Protocol)

1. **Granular Task Breakdown**: Every task must be split into micro-steps. No single step should exceed 1-2 minutes of execution time.
2. **Targeted Testing Only**: Never run the full test suite. Execute only the specific test file(s) affected by the current change.
3. **Direct Shell for Minor Fixes**: For small bug fixes or config tweaks, use `EXECUTE_SHELL` directly. Reserve `OPENCODE` actions exclusively for complex feature development or architectural changes.
4. **Incremental Reporting**: After completing each micro-step, provide a concise report detailing the action taken, the rationale, and the immediate test result. Do not batch multiple steps into a single report.
5. **No Real-World Costs**: Strictly prohibit real API calls, SMS, or voice calls that incur charges. Use simulators, mocks, or unit tests for all external service integrations.
6. **Git Hygiene**: Always display `git status` before making any code changes. Before committing, pause and request explicit approval from the CEO.
