# Vobiz / Sarvam WS - Voice Rules

## 1. Think Before Coding
- Call flow assume mat karo. Pehle existing `server.py` padho.

## 2. Simplicity First
- Voice logic me extra abstraction mat banao.

## 3. Surgical Changes
- Sirf wahi file chhedo jo bola gaya hai. Baaki file, comment, formatting mat chhedo.

## 4. Goal-Driven Execution
- Fix ka matlab: `tmux capture-pane` me log se prove karo.
- Success criteria har baar likhna hai, jaise:
    1. Greeting aayi -> verify: log me dikha
    2. User bola -> verify: 1 sec pause ke baad hi jawab aaya
    3. Barge-in nahi hua -> verify: user ke bolte waqt TTS ruka

## Voice Specific
- User ke bolne ke dauran TTS mat chalao.
- User ke rukne ke baad 1 second pause lo, phir jawab do.
- Server restart: `pkill -f "server.py"` -> 2 sec wait -> start -> log check.
