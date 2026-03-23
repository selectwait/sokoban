# Sokoban - Vibrant Web Edition

This is a modern, minimalist web version of the classic Sokoban puzzle game. 
It features 22 handcrafted levels sourced from the Yoshio Murase collection in YASC, a sleek glassmorphism UI, satisfying synthesized sound effects, and zero external dependencies.

## Features
- **22 difficulty-scaled levels**
- **Vibrant design** with lovely colors and smooth transitions tracking moves
- **Self-contained**: HTML, CSS, JS only. No build tools needed. Sound is synthesized via the Web Audio API!
- **Score tracking** saving your best steps count via local storage!

## How to Play Locally
1. Clone or download this repository.
2. Double click on `index.html` to play in any modern browser!
3. Alternatively, host it using a simple static web server (e.g. `python3 -m http.server 8000`).

## Controls
- **Arrows / WASD**: Move the character
- **R**: Restart current level

## Uploading to GitHub Pages
To make this available online free of charge:
1. Create a new repository on your GitHub account.
2. Upload `index.html`, `style.css`, `script.js`, and `levels.js` to the repository.
3. Go to your repository settings -> **Pages**.
4. Set the source branch to `main`/`master` and save.
5. In a minute, your game will be live for anyone to play!
