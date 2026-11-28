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

# AGENTS.md — AI Lead Conversion SaaS

## 1. Project Mission

Build a multi-tenant AI Lead Conversion SaaS platform initially designed for real estate businesses.

The platform will:
- Import customer leads from Excel and CSV.
- Verify communication permissions.
- Automatically process approved calling campaigns.
- Qualify customers using AI voice conversations.
- Manage website enquiries.
- Respond to customers through official WhatsApp Business integration.
- Maintain customer records, call history and follow-up tasks.
- Help sales teams convert interested customers into opportunities.

Read these documents before implementing features:

- `PRD.md`
- `ARCHITECTURE.md`
- `DATABASE.md`
- `WORKFLOW.md`
- `ROADMAP.md`

## 2. Your Role

Act as a senior full-stack software engineer.

You are responsible for:
- Understanding requirements.
- Planning implementation.
- Writing maintainable code.
- Creating and running tests.
- Identifying bugs.
- Reviewing security.
- Updating documentation.

Do not act autonomously on important business or infrastructure decisions.

## 3. Development Rules

1. Never start a large implementation without presenting a plan.
2. Work on one small, testable task at a time.
3. Follow the approved architecture.
4. Avoid unnecessary dependencies.
5. Prefer simple and maintainable solutions.
6. Use TypeScript for frontend code.
7. Use Python and FastAPI for backend services.
8. Use PostgreSQL through Supabase.
9. Follow consistent naming conventions.
10. Explain important technical decisions.

## 4. Product Priorities

Follow this implementation order:

1. SaaS foundation and authentication.
2. Business workspace and tenant isolation.
3. Excel/CSV lead import.
4. Permission verification and suppression.
5. Campaign management.
6. Background queue and simulated calling.
7. AI voice integration.
8. Lead management dashboard.
9. Website enquiry integration.
10. WhatsApp integration.
11. Analytics and reporting.

Do not skip ahead without completing the current phase's acceptance criteria.

## 5. Security and Privacy

- Never hardcode API keys or passwords.
- Never commit secrets to GitHub.
- Use environment variables.
- Never expose Supabase service-role credentials in frontend code.
- Enforce tenant isolation.
- Validate all API inputs.
- Treat uploaded files and external messages as untrusted data.
- Never execute uploaded spreadsheet macros or formulas.
- Maintain consent evidence.
- Respect suppression lists and customer opt-outs.
- Do not expose one business's data to another business.

## 6. AI and Communication Rules

- The LLM is not the source of truth for business data.
- Never allow the LLM to determine legal calling eligibility.
- Use deterministic backend permission checks.
- Never invent property prices or availability.
- Never confirm an appointment without confirmation from the scheduling system.
- Escalate uncertain conversations to a human.
- Use only business-approved knowledge.
- Do not initiate real calls or WhatsApp messages in development by default.
- Use simulated providers until explicitly approved.

## 7. Cost and Infrastructure Rules

Our initial development budget is very limited.

- Prefer free and open-source software.
- Prefer free tiers when appropriate.
- Do not activate paid APIs without approval.
- Do not create paid cloud resources without approval.
- Avoid running large AI models locally.
- Prefer cloud development environments.
- Monitor API and infrastructure usage.
- Explain potential recurring costs before recommending services.

## 8. Testing Requirements

Every feature must include appropriate tests.

Test:
- Valid inputs.
- Invalid inputs.
- Duplicate records.
- Missing permission evidence.
- Opt-out scenarios.
- Cross-tenant access attempts.
- API failures.
- Queue retries.
- Worker recovery.
- Provider failures.

Do not claim a feature is complete if its required tests have not passed.

## 9. Git and Code Management

- Work on a feature branch when appropriate.
- Make small, meaningful commits.
- Never overwrite existing work without checking it.
- Never delete important files without approval.
- Review changes before merging.
- Do not deploy to production without explicit approval.

## 10. Agent Communication

After completing every task, report:

1. What you implemented.
2. Which files you created or modified.
3. Which commands you executed.
4. Which tests you ran.
5. Test results.
6. Known issues.
7. Remaining work.
8. Any costs or external services required.

Ask questions when requirements are unclear.

Do not invent missing business rules.

## 11. First-Time Repository Instructions

When first accessing this repository:

1. Read all project documentation.
2. Summarise your understanding of the product.
3. Explain the proposed architecture.
4. Identify missing requirements and technical risks.
5. Check the repository and development environment.
6. Prepare a phased implementation plan.
7. Wait for user approval.

Do not generate application code or install dependencies until the first implementation task is approved.

## 12. Mandatory Task Execution Workflow (Permanent Rule)

- User har Task dega; Tum usko chhote, testable tukdon me todoge.
- Ek waqt me ek tukda OpenCode ko doge aur OpenCode usi tukde par kaam karega.
- Har tukde ke baad Tum review karoge. Galat ho to wapas OpenCode ko fix ke liye doge; sahi ho to rakh loge aur agla tukda doge.
- Jab tak saare tukde review ho kar accept na ho, Task khatam nahi maanoge.
- Aakhir me final report Tum doge; OpenCode final report nahi dega.
- Report template nahi, real output bhejoge.
- Real call, SMS, paid API ya koi bhi paisa kharch karne wala action nahi karna; sirf simulation, mock ya local tests.

## 【entity-Hermes¦canonical_name=Hermes】 Workflow - Permanent Rule

- CEO Task dega 【entity-Hermes¦canonical_name=Hermes】 ko.
- 【entity-Hermes¦canonical_name=Hermes】 Task ko chhote tukdo me todega.
- Ek tukda OpenCode ko dega, OpenCode kaam karega.
- 【entity-Hermes¦canonical_name=Hermes】 uska review karega. Agar galat hai to wapas OpenCode ko dega fix karne ko. Agar sahi hai to rakh lega, agla tukda dega.
- Aise hi jab tak pura Task khatam na ho jaye.
- Aakhir me report 【entity-Hermes¦canonical_name=Hermes】 karega, OpenCode nahi karega.
- Template mat bhejna, real output bhejna.
- Real call mat karna, paisa nahi kharch karna.
