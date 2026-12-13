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
