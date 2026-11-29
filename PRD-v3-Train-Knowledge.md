# SaaS Train / Knowledge — PRD v3

Goal: Client SaaS me login karke apna Pitch + FAQ + PDF / URL khud update kare, aur Live Call wala agent wahi bole — apne man se nahi.

Abhi ki haalat: URL se 8 FAQ auto-banna bana hua hai (TrainAgentCard / knowledgeBase.ts / kb/train). FAQ Add nahi hai. SaaS ka FAQ Live Agent (services/vobiz-sarvam-ws/agent.py) tak pahunchta nahi hai. Agent abhi hard-coded Ragini wali greeting bolta hai.

Order: 1 -> 2 -> 3 -> 4 -> 5 -> 6. Aage-piche nahi.

## HERMES RULES — Mandatory

1. EK BAAR ME EK HI TUKDA: Sirf wahi tukda kar jo user ne bola hai. Poora PRD ek saath mat kar.
2. MAX 30 MIN KA TUKDA: Har tukda max 30 min ka hai.
3. DONE KE BINA AGLA TUKDA NAHI: Ek tukda khatam karke ruk ja. User DONE bolega tabhi agla shuru kar.
4. BAKI FILE MAT CHHED: Sirf us tukde ki file chhed. memory.txt, qdrant_db, .env ko haath mat laga. Safai apne man se mat kar.
5. TEST CALL MAT LAGA: User bole bina test call mat laga.
6. HAR TUKDE KE BAAD REPORT: Kaun si file badli, kya badla, kaise check karein, agla tukda kya hai.
7. AGAR ATKE TO RUK JA: Guess mat kar, loop me mat fas. Exact error + file + line bata.
8. BACKUP RULE: .env / agent.py badalne se pehle .bak bana.

## Phase 1 — FAQ Manual Add / Edit

- 1.1 FAQ Table (30 min): Supabase me faqs table — id, client_id, question, answer, source (manual/url/pdf), created_at
- 1.2 FAQ Add Form UI (30 min): TrainAgentCard ke neeche + FAQ Add — Sawal + Jawab form
- 1.3 FAQ List + Edit / Delete (30 min): Har FAQ pe Edit / Delete, Delete pe confirm
- 1.4 Test (20 min): 3 FAQ add -> Refresh ke baad bhi rahe -> Delete kaam kare

## Phase 2 — SaaS ka FAQ -> Live Agent tak Pipe

- 2.1 Agent ko FAQ padhna sikhana (30 min): agent.py me function — call shuru hote hi client ka FAQ Supabase / API se laaye
- 2.2 Greeting + Pitch SaaS se (30 min): Hard-coded nahi, SaaS ke opening_script / pitch se aayega
- 2.3 Client ID se jodna (30 min): Har call me client_id jayega
- 2.4 Live Test (20 min): SaaS me 1 FAQ — Gota 3 BHK 50 lakh — Call me wahi jawab aaye

## Phase 3 — Website URL se Auto-FAQ

- 3.1 URL UI Update (30 min): URL -> Generating... -> 8 FAQ list -> Rakhna / Hatana / Edit
- 3.2 8 se 20 FAQ (20 min): knowledgeBase.ts limit 8 -> 20
- 3.3 Save to FAQ Table (30 min): Approve dabate hi FAQ table me save ho
- 3.4 Test (20 min): URL -> FAQ -> Approve -> Live Call me wahi jawab

## Phase 4 — PDF / Brochure Upload se FAQ

- 4.1 PDF Upload UI (30 min): Dashboard me PDF Upload button
- 4.2 PDF se FAQ banana (30 min): PDF text nikal ke 15-20 FAQ banana
- 4.3 PDF FAQ Approve UI (30 min): URL jaisa hi — Approve / Edit / Delete
- 4.4 Test (20 min): Brochure PDF -> Usme jo price hai, call me wahi bole

## Phase 5 — Poori UI Update

- 5.1 Train Page Layout (30 min): Ek page pe 3 tab — 1. Pitch / Greeting 2. FAQ 3. URL / PDF
- 5.2 Pitch Editor (30 min): Greeting + Pitch bada text box + preview
- 5.3 Voice Select (20 min): Male / Female wala isi Train page me
- 5.4 Status (20 min): Har section pe Trained / Draft / Not Trained

## Phase 6 — Final Testing + Cleanup

- 6.1 Full Flow Test (30 min): Naya client -> URL -> FAQ Approve -> 2 Manual FAQ -> Pitch badlo -> Call
- 6.2 CRM Webhook Fix (30 min): CRM-WEBHOOK 400 call_id is required fix — lead CRM me save ho
- 6.3 Backup Key wapas (10 min): Testing Sarvam key hatake pehle wali key wapas — .env.main-account-backup se

Total: ~10 ghante — 30-30 min ke tukdo me
