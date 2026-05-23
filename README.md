# 🛡️ EvilURL Shield

A cybersecurity web application that detects phishing domains, Unicode homograph attacks, and suspicious URLs using real-time analysis and risk scoring.

🌐 Live Demo: https://evilurl-shield.pages.dev

---

## 🚀 Features

- Unicode Homograph Attack Detection
- Mixed-script (Latin + Cyrillic) detection
- Punycode / IDN spoof detection
- Brand impersonation detection (Google, Instagram, PayPal, etc.)
- WHOIS domain age analysis
- Risk scoring engine (0–100)
- Threat level classification (LOW / MEDIUM / HIGH)
- Cybersecurity-style explanation output

---

## 🧠 How It Works

1. User enters a domain (e.g. `inѕtagram.com`)
2. System analyzes:
   - Unicode characters
   - Script mixing
   - Punycode format
   - Domain age (WHOIS)
3. Risk engine calculates a score
4. Threat level is displayed

---

## ⚙️ Tech Stack

- React (Vite)
- TypeScript
- Tailwind CSS
- Cloudflare Pages (deployment)
- HackerTarget WHOIS API

---

## 📂 Project Structure


src/
├── utils/
│ ├── scanDomain.ts
│ ├── intel.ts
│ ├── punycode.ts
│ ├── history.ts
│ └── explainThreat.ts
├── App.tsx
└── main.tsx


---

## 🛠️ Setup (Local)

```bash
git clone https://github.com/jaden-mas1010/evilurl-shield.git
cd evilurl-shield
npm install
npm run dev
📦 Build
npm run build
☁️ Deployment

Deployed using Cloudflare Pages

Build command: npm run build
Output directory: dist
⚠️ Disclaimer

This tool is for educational and cybersecurity research purposes only.

👨‍💻 Author

Jaden

GitHub: https://github.com/jaden-mas1010

⭐ Future Improvements
VirusTotal integration
AI-based phishing detection model
SOC dashboard analytics
Backend threat database

---

If you want next upgrade, I can help you add:

👉 :contentReference[oaicite:0]{index=0}  
👉 :contentReference[oaicite:1]{index=1}  
👉 :contentReference[oaicite:2]{index=2}  
👉 :contentReference[oaicite:3]{index=3}  

Just say 👍
