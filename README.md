<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=020%20HABIT%20TRACKER%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Track%20daily%20habits%2C%20streaks%20and%20weekly%20targets&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Add%2C%20edit%2C%20and%20delete%20habits%20%28name%2C%20category%2C%20target%20days%20pe;Current%20streak%20%28survives%20until%20end%20of%20today%29%20and%20best%20streak;Weekly%20progress%20bar%20against%20each%20habit%27s%20target)](https://github.com/mithaighar-toufiq/020-habit-tracker)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/020-habit-tracker?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Track daily habits, streaks and weekly targets

## Features

| Feature | Details |
|---|---|
| **Feature** | Add, edit, and delete habits (name, category, target days per week 1–7) |
| **Feature** | Current streak (survives until end of today) and best streak, computed from real check-in dates |
| **Feature** | Weekly progress bar against each habit's target |
| **Summary stats** | Summary stats: active habits, done today, best current streak, total check-ins |
| **Feature** | Canvas bar chart of habits completed per day over the last 7 days |
| **Feature** | Validation with clear errors (empty/long name, duplicate name, target out of range), empty state |
| **Feature** | Optional sample habits (demo data), clear-all, persistence in localStorage |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[020 Habit Tracker — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

# #020 Habit Tracker — Intermediate

Track daily habits with check-ins, streaks, weekly targets, and a 7-day chart. Data stays in your browser.

## Features
- Add, edit, and delete habits (name, category, target days per week 1–7)
- Tap any of the last 7 days to toggle a check-in (today is highlighted); future days cannot be checked because only past/today circles are shown
- Current streak (survives until end of today) and best streak, computed from real check-in dates
- Weekly progress bar against each habit's target
- Summary stats: active habits, done today, best current streak, total check-ins
- Canvas bar chart of habits completed per day over the last 7 days
- Validation with clear errors (empty/long name, duplicate name, target out of range), empty state
- Optional sample habits (demo data), clear-all, persistence in `localStorage`

## How to run
Open `index.html` in any browser (double-click). No server, install, or internet needed.

## Tech
Three files (index.html, style.css, script.js): vanilla JavaScript, hand-drawn canvas chart, inline SVG logo. No external fonts, images, libraries, or APIs.

## Honest limits
- Single-device/browser only: no account, sync, reminders, or notifications; clearing site data erases history.
- Check-ins can be back-filled for the last 7 days only (older history still counts toward streaks/totals once recorded).

Built by MITHAIGHAR TOUFIQ

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
