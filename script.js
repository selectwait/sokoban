// Sokoban Engine
document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const boardEl = document.getElementById("board");
  const levelIndicator = document.getElementById("level-indicator");
  const stepsCounter = document.getElementById("steps-counter");
  const bestStepsCounter = document.getElementById("best-steps-counter");
  const winOverlay = document.getElementById("win-overlay");
  const winStepsEl = document.getElementById("win-steps");
  const btnContinue = document.getElementById("btn-continue");
  const btnUndo = document.getElementById("btn-undo");
  const btnAuto = document.getElementById("btn-auto");
  const btnRestart = document.getElementById("btn-restart");
  const btnLevel1 = document.getElementById("btn-level1");
  const btnNext = document.getElementById("btn-next");
  const gameCompleteOverlay = document.getElementById("game-complete-overlay");
  const btnPlayAgain = document.getElementById("btn-play-again");
  const deadlockOverlay = document.getElementById("deadlock-overlay");
  const btnDeadlockUndo = document.getElementById("btn-deadlock-undo");
  const btnDeadlockRestart = document.getElementById("btn-deadlock-restart");

  // Symbols
  const WALL = '#';
  const PLAYER = '@';
  const PLAYER_ON_GOAL = '+';
  const BOX = '$';
  const BOX_ON_GOAL = '*';
  const GOAL = '.';
  const FLOOR_EMPTY = ' ';
  const FLOOR_DOT = '-'; // Sometimes used in text
  const FLOOR_UNDER = '_';

  // Game State
  let currentLevelIdx = 0;
  let grid = [];
  let cols = 0;
  let rows = 0;
  let playerPos = { x: 0, y: 0 };
  let steps = 0;
  let isLevelComplete = false;
  let history = [];
  let autoSolveInterval = null;

  function stopAutoSolve() {
    if (autoSolveInterval) {
      clearInterval(autoSolveInterval);
      autoSolveInterval = null;
      if (btnAuto) btnAuto.innerText = "Auto Solve";
    }
  }

  // Audio Context (initialized on first interaction)
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, type, duration, vol) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function playMove() {
    playTone(300, 'sine', 0.1, 0.1);
  }

  function playPush() {
    playTone(150, 'square', 0.15, 0.15);
  }

  function playWin() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [400, 500, 600, 800].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.1, now + (idx * 0.1));
      gain.gain.exponentialRampToValueAtTime(0.01, now + (idx * 0.1) + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + (idx * 0.1));
      osc.stop(now + (idx * 0.1) + 0.15);
    });
  }

  // LocalStorage Utils
  function getBestScore(lvlIndex) {
    const raw = localStorage.getItem('sokoban_best');
    if (!raw) return null;
    const scores = JSON.parse(raw);
    return scores[lvlIndex] || null;
  }

  function saveBestScore(lvlIndex, s) {
    const raw = localStorage.getItem('sokoban_best');
    const scores = raw ? JSON.parse(raw) : {};
    if (!scores[lvlIndex] || s < scores[lvlIndex]) {
      scores[lvlIndex] = s;
      localStorage.setItem('sokoban_best', JSON.stringify(scores));
      return true;
    }
    return false;
  }

  function getUnlockedLevel() {
    const raw = localStorage.getItem('sokoban_unlocked');
    return raw ? parseInt(raw) : 0;
  }

  function unlockLevel(idx) {
    const max = getUnlockedLevel();
    if (idx > max) {
      localStorage.setItem('sokoban_unlocked', idx.toString());
    }
  }

  // Load level
  function loadLevel(idx) {
    if (idx < 0 || idx >= window.levelsData.length) return;
    
    stopAutoSolve();
    currentLevelIdx = idx;
    steps = 0;
    isLevelComplete = false;
    history = [];
    winOverlay.classList.add('hidden');
    gameCompleteOverlay.classList.add('hidden');
    deadlockOverlay.classList.add('hidden');
    
    // Parse level string
    const rawTxt = window.levelsData[idx];
    const lines = rawTxt.split('\n');
    grid = [];
    cols = 0;
    
    lines.forEach((line, y) => {
      const row = [];
      for(let x = 0; x < line.length; x++) {
        const char = line[x];
        if (char === PLAYER || char === PLAYER_ON_GOAL) {
          playerPos = { x, y };
        }
        row.push(char);
      }
      grid.push(row);
      if (line.length > cols) cols = line.length;
    });
    
    rows = grid.length;
    updateUI();
  }

  function updateUI() {
    // Top bar stats
    levelIndicator.innerText = (currentLevelIdx + 1);
    stepsCounter.innerText = steps;
    const best = getBestScore(currentLevelIdx);
    bestStepsCounter.innerText = best ? best : '-';
    
    // Render Board
    boardEl.innerHTML = '';
    for (let y = 0; y < rows; y++) {
      const rowEl = document.createElement('div');
      rowEl.className = 'row';
      for (let x = 0; x < cols; x++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        
        let char = grid[y] && grid[y][x] ? grid[y][x] : FLOOR_EMPTY;
        
        // Background base
        if (char === WALL) {
          cell.innerHTML = '<div class="wall" style="width:100%;height:100%"></div>';
        } else if (char === GOAL || char === PLAYER_ON_GOAL || char === BOX_ON_GOAL) {
          cell.innerHTML = '<div class="goal" style="width:100%;height:100%"></div>';
        } else if (char !== FLOOR_EMPTY && char !== FLOOR_DOT && char !== FLOOR_UNDER) {
          cell.innerHTML = '<div class="floor" style="width:100%;height:100%"></div>';
        }

        // Entities on top
        if (char === BOX || char === BOX_ON_GOAL) {
          const b = document.createElement('div');
          b.className = 'box';
          if (char === BOX_ON_GOAL) b.classList.add('on-goal');
          cell.appendChild(b);
        }
        
        if (char === PLAYER || char === PLAYER_ON_GOAL) {
          const p = document.createElement('div');
          p.className = 'player';
          cell.appendChild(p);
        }
        
        rowEl.appendChild(cell);
      }
      boardEl.appendChild(rowEl);
    }

    if (getUnlockedLevel() > currentLevelIdx) {
      btnNext.classList.remove('hidden');
    } else {
      btnNext.classList.add('hidden');
    }
  }

  function isWin() {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const char = grid[y] && grid[y][x];
        if (char === GOAL || char === PLAYER_ON_GOAL) {
          return false; // Still an empty goal
        }
      }
    }
    return true;
  }

  function checkCornerDeadlock(bx, by) {
    if (grid[by][bx] === BOX_ON_GOAL) return false;
    
    const isWall = (cx, cy) => {
      if (cy < 0 || cy >= rows || cx < 0 || cx >= cols) return true;
      return grid[cy][cx] === WALL;
    };
    
    const up = isWall(bx, by - 1);
    const down = isWall(bx, by + 1);
    const left = isWall(bx - 1, by);
    const right = isWall(bx + 1, by);
    
    return ((up && left) || (up && right) || (down && left) || (down && right));
  }

  // Core Logic
  function move(dx, dy) {
    if (isLevelComplete) return;
    initAudio();

    const currentX = playerPos.x;
    const currentY = playerPos.y;
    const targetX = currentX + dx;
    const targetY = currentY + dy;
    const beyondX = targetX + dx;
    const beyondY = targetY + dy;

    // Helper to read grid
    const getAt = (x, y) => {
      if (y < 0 || y >= rows || x < 0 || x >= cols) return WALL;
      return grid[y][x] || FLOOR_EMPTY;
    }

    const setAt = (x, y, v) => {
      grid[y][x] = v;
    }

    const t = getAt(targetX, targetY);

    // Wall collision
    if (t === WALL) return;

    let moved = false;
    let pushed = false;

    // Empty space or goal
    if (t === FLOOR_EMPTY || t === FLOOR_DOT || t === FLOOR_UNDER || t === GOAL) {
      moved = true;
    } 
    // Box
    else if (t === BOX || t === BOX_ON_GOAL) {
      const b = getAt(beyondX, beyondY);
      if (b === FLOOR_EMPTY || b === FLOOR_DOT || b === FLOOR_UNDER || b === GOAL) {
        // We can push the box
        setAt(beyondX, beyondY, (b === GOAL) ? BOX_ON_GOAL : BOX);
        setAt(targetX, targetY, (t === BOX_ON_GOAL) ? GOAL : FLOOR_EMPTY);
        pushed = true;
        moved = true;
      }
    }

    if (moved) {
      // Save history
      history.push({
        grid: grid.map(r => [...r]),
        playerPos: { ...playerPos },
        steps: steps
      });

      // Update old pos
      const oldChar = getAt(currentX, currentY);
      setAt(currentX, currentY, oldChar === PLAYER_ON_GOAL ? GOAL : FLOOR_EMPTY);
      
      // Update new pos
      const destChar = getAt(targetX, targetY);
      setAt(targetX, targetY, destChar === GOAL ? PLAYER_ON_GOAL : PLAYER);
      
      playerPos.x = targetX;
      playerPos.y = targetY;
      steps++;
      
      if (pushed) {
        playPush();
        if (checkCornerDeadlock(beyondX, beyondY) && !autoSolveInterval) {
          setTimeout(() => {
            deadlockOverlay.classList.remove('hidden');
          }, 150);
        }
      } else {
        playMove();
      }

      updateUI();

      if (isWin()) {
        isLevelComplete = true;
        playWin();
        saveBestScore(currentLevelIdx, steps);
        unlockLevel(currentLevelIdx + 1);
        
        setTimeout(() => {
          if (currentLevelIdx === window.levelsData.length - 1) {
            gameCompleteOverlay.classList.remove('hidden');
          } else {
            winStepsEl.innerText = steps;
            winOverlay.classList.remove('hidden');
            btnNext.classList.remove('hidden');
          }
        }, 400); // Wait for the last box to reach the goal visually
      }
    }
  }

  // Controls
  window.addEventListener('keydown', (e) => {
    stopAutoSolve();
    switch(e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        move(0, -1);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        move(0, 1);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        move(-1, 0);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        move(1, 0);
        break;
      case 'r':
      case 'R':
        loadLevel(currentLevelIdx);
        break;
      case 'u':
      case 'U':
        undo();
        break;
    }
  });

  function undo() {
    stopAutoSolve();
    if (isLevelComplete || history.length === 0) return;
    const lastState = history.pop();
    grid = lastState.grid.map(row => [...row]);
    playerPos = { ...lastState.playerPos };
    steps = lastState.steps;
    deadlockOverlay.classList.add('hidden');
    updateUI();
  }

  document.getElementById("btn-up").addEventListener("click", () => { stopAutoSolve(); move(0, -1); });
  document.getElementById("btn-down").addEventListener("click", () => { stopAutoSolve(); move(0, 1); });
  document.getElementById("btn-left").addEventListener("click", () => { stopAutoSolve(); move(-1, 0); });
  document.getElementById("btn-right").addEventListener("click", () => { stopAutoSolve(); move(1, 0); });

  function startAutoSolve() {
    if (autoSolveInterval) {
      stopAutoSolve();
      return;
    }
    
    // Restart level to ensure clean state
    loadLevel(currentLevelIdx);
    
    const solutionStr = window.solutionsData[currentLevelIdx];
    if (!solutionStr) {
      alert("No solution available for this level.");
      return;
    }

    btnAuto.innerText = "Stop Auto";
    let stepIndex = 0;

    autoSolveInterval = setInterval(() => {
      if (stepIndex >= solutionStr.length || isLevelComplete) {
        stopAutoSolve();
        return;
      }

      const moveChar = solutionStr[stepIndex].toLowerCase();
      let dx = 0, dy = 0;
      if (moveChar === 'u') dy = -1;
      else if (moveChar === 'd') dy = 1;
      else if (moveChar === 'l') dx = -1;
      else if (moveChar === 'r') dx = 1;

      if (dx !== 0 || dy !== 0) {
        move(dx, dy);
      }
      stepIndex++;
    }, 1000); // 1 second delay
  }

  btnAuto.addEventListener("click", startAutoSolve);
  btnUndo.addEventListener("click", undo);
  btnRestart.addEventListener("click", () => loadLevel(currentLevelIdx));
  btnLevel1.addEventListener("click", () => loadLevel(0));
  btnDeadlockUndo.addEventListener("click", undo);
  btnDeadlockRestart.addEventListener("click", () => loadLevel(currentLevelIdx));
  btnNext.addEventListener("click", () => {
    if (currentLevelIdx < window.levelsData.length - 1) {
      loadLevel(currentLevelIdx + 1);
    }
  });
  btnContinue.addEventListener("click", () => {
    loadLevel(currentLevelIdx + 1);
  });
  btnPlayAgain.addEventListener("click", () => {
    loadLevel(0);
  });

  // Init
  // load the highest unlocked level or level 0
  const highest = getUnlockedLevel();
  loadLevel(Math.min(highest, window.levelsData.length - 1));

  // Initialize audio on first click just to be safe with browser policies
  document.body.addEventListener('click', initAudio, { once: true });
});
