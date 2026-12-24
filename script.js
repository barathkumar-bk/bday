
/* --------------------------------
   ORIGINAL LOVE QUIZ
-------------------------------- */

const questions = [
  {
    question: "When did we first meet? ❤️",
    type: "choice",
    options: ["Jan 15", "Jan 12", "Jan 13", "Jan 14"],
    answer: "Jan 13",
    message: "Yeah I k you will answer this easily ♥ wait for tougher one 😉"
  },
  {
    question: "What is your favourite dress for me? 😍",
    type: "choice",
    options: ["Red shirt", "Sandal Full top", "Blue full top", "Black chudi"],
    answer: "Blue full top",
    message: "Correct my little karadi 🐼. You're pretty cutie pie.❤️😘"
  },
  {
    question: "Which area in our college is favourite for us? 🥰",
    type: "text",
    answers: ["mechanical block", "mech block"],
    message: "A memory with you in that block is my favourite part of my college life. 😘😘😁"
  },
  {
    question: "At which place did I give you a cheek kiss? 😘",
    type: "text",
    answers: ["aerohub", "aero hub"],
    message: "Aww you sweetie pie. It pretty to you remembered.❤️😍"
  },
  {
    question: "When did I give you your first cheek kiss? 💋",
    type: "choice",
    options: ["Oct 20 2023", "Jun 14 2023", "Jun 05 2023", "Oct 15 2023"],
    answer: "Oct 20 2023",
    message: "♥ Aww cutie u remember this .. I can't believe it.. luv you ♥ Pattu Kutty."
  },
  {
    question: "Where did you cry for the first time because of me? 🥺",
    type: "text",
    answers: ["basketball court", "basket ball court", "basketball ground"],
    message: "🤣 you remember these is pretty funny kutty ponnu"
  },
  {
    question: "What was the first thing I bought for you? 🎁",
    type: "choice",
    options: ["Drawing", "Bracelet", "Earring", "Keychain"],
    answer: "Earring",
    message: "Super smart you answered correct you're the special person for me 😁😍😘❤️❤️"
  }
];

const wrongMessages = [
  "Unnaku en mela pasama illa 😣😠",
  "Wronggg! But you're still my favourite idiot! 🤭❤️",
  "Enna Karadi, marandhutiya? 🥺 Try once more!",
  "Nooo! Your boy is disappointed for 0.5 seconds! 😂",
  "Wrong answer, but unlimited kisses for trying! 😘",
  "Birthday baby nu pakuran illanu vei kondruvan unna 🔪😒"
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let questionCompleted = false;
let hasAttempted = false;

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
  currentQuestion = 0;
  score = 0;
  loadQuestion();
  showScreen("quiz-screen");
}

function loadQuestion() {
  const q = questions[currentQuestion];

  selectedAnswer = "";
  questionCompleted = false;
  hasAttempted = false;

  document.getElementById("question-counter").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  document.getElementById("score-preview").textContent = `❤️ ${score} points`;

  document.getElementById("progress-bar").style.width =
    `${(currentQuestion / questions.length) * 100}%`;

  document.getElementById("question-text").textContent = q.question;
  document.getElementById("feedback").textContent = "";

  document.getElementById("check-btn").classList.remove("hidden");
  document.getElementById("next-btn").classList.add("hidden");

  const area = document.getElementById("answer-area");
  area.innerHTML = "";

  if (q.type === "choice") {
    const list = document.createElement("div");
    list.className = "option-list";

    q.options.forEach(option => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = option;

      btn.addEventListener("click", () => {
        if (questionCompleted) return;

        list.querySelectorAll(".option-btn").forEach(b =>
          b.classList.remove("selected")
        );

        btn.classList.add("selected");
        selectedAnswer = option;
      });

      list.appendChild(btn);
    });

    area.appendChild(list);
  } else {
    const input = document.createElement("input");
    input.type = "text";
    input.id = "quiz-text-answer";
    input.className = "text-answer";
    input.placeholder = "Type your answer...";
    input.autocomplete = "off";

    area.appendChild(input);
  }
}

function normalizeAnswer(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
}

function getQuizAnswer() {
  const q = questions[currentQuestion];

  if (q.type === "choice") return selectedAnswer;

  const input = document.getElementById("quiz-text-answer");
  return input ? input.value.trim() : "";
}

function isQuizCorrect(answer) {
  const q = questions[currentQuestion];

  if (q.type === "choice") {
    return normalizeAnswer(answer) === normalizeAnswer(q.answer);
  }

  return q.answers.some(item =>
    normalizeAnswer(item) === normalizeAnswer(answer)
  );
}

function checkAnswer() {
  if (questionCompleted) return;

  const answer = getQuizAnswer();

  if (!answer) {
    document.getElementById("feedback").textContent =
      "Choose or type an answer first, cutie! 💗";
    return;
  }

  const correct = isQuizCorrect(answer);
  const feedback = document.getElementById("feedback");

  if (correct) {
    if (!hasAttempted) score++;

    questionCompleted = true;
    feedback.textContent = questions[currentQuestion].message;
    feedback.style.color = "#27945b";

    document.getElementById("check-btn").classList.add("hidden");
    document.getElementById("next-btn").classList.remove("hidden");

    document.querySelectorAll(".option-btn").forEach(btn => {
      btn.disabled = true;
    });

    const input = document.getElementById("quiz-text-answer");
    if (input) input.disabled = true;
  } else {
    hasAttempted = true;

    feedback.textContent =
      wrongMessages[Math.floor(Math.random() * wrongMessages.length)];

    feedback.style.color = "#d94c80";
  }
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  showScreen("result-screen");

  document.getElementById("final-score").textContent = `${score}/7`;

  let title = "";
  let message = "";

  if (score === 7) {
    title = "Awesome Cutie! 🏆";
    message = "You remember everything! My smart little Karadi. Love you loads! ❤️";
  } else if (score === 6) {
    title = "Smart Girl! 😍";
    message = "Almost perfect! One little punishment is waiting for you. 🤭";
  } else if (score === 5) {
    title = "Polachi Poo! 🌸";
    message = "Not bad, kutty! You still deserve unlimited love. ❤️";
  } else if (score === 4) {
    title = "Unnaku en mela pasama illa? 🥺";
    message = "Looks like you need to remember our memories a little more! 😂❤️";
  } else {
    title = "My Forgetful Karadi! 🐼";
    message = "You lost this round, but you can never lose my love. ❤️";
  }

  document.getElementById("result-title").textContent = title;
  document.getElementById("result-message").textContent = message;

  const songSection = document.getElementById("song-section");
  songSection.classList.toggle("hidden", score < 5);

  if (score >= 5) {
    const song = document.getElementById("song");
    song.currentTime = 0;
    song.play().catch(() => {});
  }
}

function replaySong() {
  const song = document.getElementById("song");
  song.currentTime = 0;
  song.play().catch(() => {});
}


/* --------------------------------
   MEMORY MATCH GAME
-------------------------------- */

const emojiPairs = [
  { id: "emoji1", emoji: "💗" },
  { id: "emoji2", emoji: "🐼" },
  { id: "emoji3", emoji: "🌹" },
  { id: "emoji4", emoji: "😘" }
];

let memoryDeck = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let memoryLocked = false;

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function startMemoryGame() {
  showScreen("memory-screen");

  matchedPairs = 0;
  moves = 0;
  flippedCards = [];
  memoryLocked = false;

  document.getElementById("move-count").textContent = "0";
  document.getElementById("pair-count").textContent = "0";

  document.getElementById("memory-feedback").textContent =
    "Find the matching memories, cutie! 🐼";

  memoryDeck = [];

  // 12 couple photo pairs
  for (let i = 1; i <= 12; i++) {
    memoryDeck.push({
      id: `photo${i}`,
      type: "photo",
      src: `assets/photo${i}.jpeg`
    });

    memoryDeck.push({
      id: `photo${i}`,
      type: "photo",
      src: `assets/photo${i}.jpeg`
    });
  }

  // 4 cute emoji pairs
  emojiPairs.forEach(pair => {
    memoryDeck.push({
      id: pair.id,
      type: "emoji",
      emoji: pair.emoji
    });

    memoryDeck.push({
      id: pair.id,
      type: "emoji",
      emoji: pair.emoji
    });
  });

  memoryDeck = shuffle(memoryDeck);
  renderMemoryCards();
}

function renderMemoryCards() {
  const grid = document.getElementById("memory-grid");
  grid.innerHTML = "";

  memoryDeck.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "memory-card";
    button.type = "button";
    button.dataset.index = index;
    button.setAttribute("aria-label", "Hidden memory card");

    if (card.type === "photo") {
      const img = document.createElement("img");
      img.className = "card-face";
      img.src = card.src;
      img.alt = "A couple memory";

      img.onerror = () => {
        img.style.display = "none";
        button.textContent = "❤️";
      };

      button.appendChild(img);
    } else {
      const emoji = document.createElement("span");
      emoji.className = "card-emoji";
      emoji.textContent = card.emoji;
      button.appendChild(emoji);
    }

    button.addEventListener("click", () => flipMemoryCard(index));
    grid.appendChild(button);
  });
}

function flipMemoryCard(index) {
  if (memoryLocked || moves >= 40) return;

  const grid = document.getElementById("memory-grid");
  const button = grid.children[index];

  if (
    button.classList.contains("flipped") ||
    button.classList.contains("matched")
  ) return;

  button.classList.add("flipped");
  flippedCards.push({ index, card: memoryDeck[index] });

  if (flippedCards.length === 2) {
    moves++;
    document.getElementById("move-count").textContent = moves;
    memoryLocked = true;

    const [first, second] = flippedCards;

    if (first.card.id === second.card.id) {
      setTimeout(() => {
        grid.children[first.index].classList.add("matched");
        grid.children[second.index].classList.add("matched");

        matchedPairs++;

        document.getElementById("pair-count").textContent = matchedPairs;

        document.getElementById("memory-feedback").textContent =
          "Yayyy! You found a matching pair! ❤️";

        flippedCards = [];
        memoryLocked = false;

        if (matchedPairs === 16) {
          document.getElementById("memory-feedback").textContent =
            "Awww! You remember our little moments! Five secrets are waiting for you! 🔐❤️";

          setTimeout(startQuests, 10000);
        } else if (moves >= 40) {
          showMemoryRetry();
        }
      }, 450);
    } else {
      document.getElementById("memory-feedback").textContent =
        "Not a match! Try another pair, Karadi. 🤭";

      setTimeout(() => {
        grid.children[first.index].classList.remove("flipped");
        grid.children[second.index].classList.remove("flipped");

        flippedCards = [];
        memoryLocked = false;

        if (moves >= 40) showMemoryRetry();
      }, 850);
    }
  }
}

function showMemoryRetry() {
  if (matchedPairs === 16) return;

  document.getElementById("memory-feedback").textContent =
    "40 moves are over! Let's give those memories another try. 💗";

  const restart = document.getElementById("memory-restart");
  restart.textContent = "Try Again 💕";
  restart.classList.remove("hidden");
}


/* --------------------------------
   FIVE MYSTERY CHALLENGES
-------------------------------- */

const quests = [
  {
    title: "Unscramble the Secret 🔤",
    emoji: "🧩",
    clue: "Unscramble these letters to find the special nickname I lovingly call you:\n\nR  I  K  A  H  U  T  R",
    answers: ["Tharkuri", "THARKURI", "tharkuri"],
    success: "Correct! You know your special nickname! 🤭❤️"
  },
  {
    title: "Who Am I? 🐼",
    emoji: "💗",
    clue: "I am a cute, cuddly animal.\nI love bamboo, have black-and-white fur, and remind someone of his favourite girl.\nWho am I?",
    answers: ["Karadi", "karadi", "KARADI"],
    success: "That's my Karadi! You got it! 🐼😘"
  },
  {
    title: "Our First Movie Date 🎬",
    emoji: "🍿",
    clue: "Lights off, screen on, and you sitting beside me. 🎥❤️\nOne of our sweetest memories began that day.\nCan you remember the date of our very first movie date?",
    answers: ["june5", "5june", "05june", "june05", "05/06", "0506", "JUNE05", "05JUNE", "JUNE5", "5JUNE"],
    success: "Awww! You remember our first movie date! 🎬❤️"
  },
  {
    title: "The October Calendar Mystery 📅",
    emoji: "🗓️",
    clue: "The day you express your love :\n\n26 is the square root of 676.\nKeep that number in mind. Which October date does it point to?",
    answers: ["october26", "26october", "oct26", "26oct", "october 26", "26 october", "OCTOBER26", "26OCTOBER", "26 OCTOBER", "OCTOBER 26", "October 26", "26 October", "26October", "October26"],
    success: "You solved the calendar mystery! 🔐"
  },
  {
    title: "The Final Date Riddle 💌",
    emoji: "❤️",
    clue: "One last date stands between you and your treasure.\n\nThink of October's 31 days. Count backwards 11 days from the final day. What date do you get?",
    answers: ["october20", "20october", "oct20", "20oct", "october 20", "20 october", "OCTOBER20", "20OCTOBER", "20 OCTOBER", "OCTOBER 20", "October 20", "20 October", "20October", "October20"],
    success: "You unlocked the final secret! My clever girl! ❤️"
  }
];

let currentQuest = 0;
let questCompleted = false;
let questWrongAttempts = 0;

function startQuests() {
  currentQuest = 0;
  showScreen("quest-screen");
  loadQuest();
}

function loadQuest() {
  const quest = quests[currentQuest];

  questCompleted = false;
  questWrongAttempts = 0;

  document.getElementById("quest-counter").textContent =
    `Quest ${currentQuest + 1} of ${quests.length}`;

  document.getElementById("quest-progress-bar").style.width =
    `${(currentQuest / quests.length) * 100}%`;

  document.getElementById("quest-emoji").textContent = quest.emoji;
  document.getElementById("quest-title").textContent = quest.title;
  document.getElementById("quest-clue").textContent = quest.clue;
  document.getElementById("quest-answer").value = "";
  document.getElementById("quest-feedback").textContent = "";

  document.getElementById("quest-answer").disabled = false;
  document.getElementById("quest-check-btn").classList.remove("hidden");
  document.getElementById("quest-next-btn").classList.add("hidden");

  document.getElementById("quest-answer").focus();
}

function checkQuestAnswer() {
  if (questCompleted) return;

  const input = document.getElementById("quest-answer");
  const answer = normalizeAnswer(input.value);

  if (!answer) {
    document.getElementById("quest-feedback").textContent =
      "Type your answer first, detective! 💗";
    return;
  }

  const correct = quests[currentQuest].answers.some(item =>
    normalizeAnswer(item) === answer
  );

  const feedback = document.getElementById("quest-feedback");

  if (correct) {
    questCompleted = true;
    feedback.textContent = quests[currentQuest].success;
    feedback.style.color = "#27945b";

    input.disabled = true;

    document.getElementById("quest-check-btn").classList.add("hidden");
    document.getElementById("quest-next-btn").classList.remove("hidden");
  } else {
    questWrongAttempts++;

    const messages = [
      "Nooo! That's not it, cutie. Try once more! 🤭",
      "Think a little harder, Karadi! You can do it! 🥺❤️",
      "One more try! Our memories are waiting! 💗"
    ];

    feedback.textContent =
      messages[Math.min(questWrongAttempts - 1, messages.length - 1)];

    feedback.style.color = "#d94c80";
  }
}

function nextQuest() {
  currentQuest++;

  if (currentQuest < quests.length) {
    loadQuest();
  } else {
    showScreen("letter-screen");
  }
}

document.getElementById("quest-answer").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    if (questCompleted) nextQuest();
    else checkQuestAnswer();
  }
});


/* --------------------------------
   LETTER AND FINAL LEVELS
-------------------------------- */

function openLetter() {
  document.getElementById("envelope").classList.add("open");
  document.getElementById("gift-clue").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("letter-content").classList.remove("hidden");
    document.getElementById("open-letter-btn").classList.add("hidden");
  }, 700);
}

function showVideoLevel() {
  showScreen("video-screen");
}

function showPoemLevel() {
  const birthdayVideo = document.getElementById("birthday-video");
  birthdayVideo.pause();

  showScreen("poem-screen");
}

function restartGame() {
  // Stop any running panda game animation
  runActive = false;
  runRescuing = false;

  if (runAnimation) {
    cancelAnimationFrame(runAnimation);
    runAnimation = null;
  }

  document.getElementById("song").pause();
  document.getElementById("song").currentTime = 0;

  document.getElementById("birthday-video").pause();
  document.getElementById("poem-video").pause();

  document.getElementById("letter-content").classList.add("hidden");
  document.getElementById("open-letter-btn").classList.remove("hidden");
  document.getElementById("envelope").classList.remove("open");

  document.getElementById("gift-clue").classList.add("hidden");

  startGame();
}


/* --------------------------------
   LEVEL 2 - OUR LOVE RUN
-------------------------------- */

// Canvas
const runCanvas = document.getElementById("love-run-canvas");
const runCtx = runCanvas.getContext("2d");

// Panda face photos
const girlFace = new Image();
girlFace.src = "assets/her-face.jpg";

const boyFace = new Image();
boyFace.src = "assets/my-face.jpg";

// Redraw the canvas when photos finish loading
girlFace.onload = () => {
  drawRunScene();
};

boyFace.onload = () => {
  drawRunScene();
};

// Show missing image paths in the browser console
girlFace.onerror = () => {
  console.error("Girl panda photo not found:", girlFace.src);
};

boyFace.onerror = () => {
  console.error("Boy panda photo not found:", boyFace.src);
};


// Game state
let runActive = false;
let runRescuing = false;
let runWon = false;

let runAnimation = null;
let runScore = 0;
let runTime = 60;
let runLives = 3;
let runLastTime = 0;
let runSpawnTimer = 0;
let runObjects = [];

let runPlayer = {
  x: 145,
  y: 280,
  width: 80,
  height: 85,
  velocityY: 0,
  jumping: false,
  grounded: true
};

const RUN_GROUND = 365;
const RUN_TARGET = 500;
const RUN_GRAVITY = 1700;
const RUN_JUMP = -650;


// Open the panda game screen
function startLoveRun() {
  // Stop any previous game animation
  runActive = false;
  runRescuing = false;

  if (runAnimation) {
    cancelAnimationFrame(runAnimation);
    runAnimation = null;
  }

  showScreen("love-run-screen");

  document.getElementById("run-start-panel").classList.remove("hidden");
  document.getElementById("run-controls").classList.add("hidden");
  document.getElementById("run-fail-panel").classList.add("hidden");
  document.getElementById("run-win-panel").classList.add("hidden");

  document.getElementById("run-message").textContent =
    "Your panda boy is waiting for you! Rescue him! ❤️";

  drawRunScene();
}


// Start or restart the game
function beginLoveRun() {
  if (runAnimation) {
    cancelAnimationFrame(runAnimation);
    runAnimation = null;
  }

  runActive = true;
  runRescuing = false;
  runWon = false;

  runScore = 0;
  runTime = 60;
  runLives = 3;
  runLastTime = 0;
  runSpawnTimer = 0;
  runObjects = [];

  // Reset the girl panda to her starting position
  runPlayer.x = 145;
  runPlayer.y = RUN_GROUND - runPlayer.height;
  runPlayer.velocityY = 0;
  runPlayer.jumping = false;
  runPlayer.grounded = true;

  document.getElementById("run-start-panel").classList.add("hidden");
  document.getElementById("run-fail-panel").classList.add("hidden");
  document.getElementById("run-win-panel").classList.add("hidden");
  document.getElementById("run-controls").classList.remove("hidden");

  document.getElementById("run-message").textContent =
    "Go go go, my little panda! Collect those hearts! 💗";

  updateRunHUD();

  runLastTime = performance.now();
  runAnimation = requestAnimationFrame(runLoop);
}


// Jump control
function jumpPanda() {
  if (!runActive || runRescuing || !runPlayer.grounded) return;

  runPlayer.velocityY = RUN_JUMP;
  runPlayer.grounded = false;
  runPlayer.jumping = true;
}


// Tap the canvas to jump
runCanvas.addEventListener("pointerdown", () => {
  if (runActive && !runRescuing) {
    jumpPanda();
  }
});


// Spacebar to jump
document.addEventListener("keydown", event => {
  if (
    event.code === "Space" &&
    document.getElementById("love-run-screen").classList.contains("active")
  ) {
    event.preventDefault();
    jumpPanda();
  }
});


// Update score, timer and lives display
function updateRunHUD() {
  document.getElementById("run-score").textContent = runScore;
  document.getElementById("run-time").textContent = Math.ceil(runTime);

  document.getElementById("run-lives").textContent =
    "❤️".repeat(runLives) + "🖤".repeat(3 - runLives);

  document.getElementById("run-progress-fill").style.width =
    `${Math.min(100, (runScore / RUN_TARGET) * 100)}%`;
}


// Main game animation loop
function runLoop(now) {
  if (!runActive) return;

  const dt = Math.min((now - runLastTime) / 1000, 0.035);
  runLastTime = now;

  updateRunGame(dt);
  drawRunScene();

  if (runActive) {
    runAnimation = requestAnimationFrame(runLoop);
  }
}


// Update game logic
function updateRunGame(dt) {

  // SPECIAL RESCUE ANIMATION
  // Once she reaches 500 points, she runs towards her boy.
  if (runRescuing) {
    runPlayer.x += 260 * dt;

    if (runPlayer.x >= 665) {
      runPlayer.x = 665;
      runRescuing = false;
      endRunGame(true);
    }

    return;
  }

  runTime -= dt;

  if (runTime <= 0) {
    runTime = 0;
    updateRunHUD();
    endRunGame(false);
    return;
  }


  // Panda jumping physics
  runPlayer.velocityY += RUN_GRAVITY * dt;
  runPlayer.y += runPlayer.velocityY * dt;

  if (runPlayer.y + runPlayer.height >= RUN_GROUND) {
    runPlayer.y = RUN_GROUND - runPlayer.height;
    runPlayer.velocityY = 0;
    runPlayer.grounded = true;
    runPlayer.jumping = false;
  }


  // Spawn objects
  runSpawnTimer -= dt;

  if (runSpawnTimer <= 0) {
    spawnRunObject();

    // Gradually increase challenge
    runSpawnTimer = Math.max(0.65, 1.2 - runScore / 1800);
  }


  const speed = 330 + runScore * 0.12;

  for (let i = runObjects.length - 1; i >= 0; i--) {
    const obj = runObjects[i];

    obj.x -= speed * dt;

    if (!obj.collected && checkRunCollision(runPlayer, obj)) {
      obj.collected = true;

      if (obj.type === "heart") {
        runScore += 10;

        document.getElementById("run-message").textContent =
          "Yayyy! A heart for your boy! ❤️";

      } else if (obj.type === "gold") {
        runScore += 30;

        document.getElementById("run-message").textContent =
          "Golden love! +30 points! 💛";

      } else if (obj.type === "clock") {
        runTime += 10;

        document.getElementById("run-message").textContent =
          "Time bonus! 10 more seconds! ⏰❤️";

      } else if (obj.type === "broken") {
        loseRunLife();

      } else if (obj.type === "rock") {
        if (runPlayer.grounded) {
          loseRunLife();
        }
      }
    }

    if (obj.x < -60 || obj.collected) {
      runObjects.splice(i, 1);
    }
  }


  updateRunHUD();


  // Check for victory before checking remaining lives
  if (runScore >= RUN_TARGET) {
    runScore = RUN_TARGET;
    runObjects = [];

    runRescuing = true;

    document.getElementById("run-message").textContent =
      "SHE'S COMINGGG! Your kutty ponnu is running to rescue you! 🐼❤️";

    updateRunHUD();
    return;
  }


  // Check whether she has lost all lives
  if (runLives <= 0) {
    endRunGame(false);
  }
}


// Create hearts, obstacles and bonuses
function spawnRunObject() {
  const roll = Math.random();

  let type = "heart";

  if (roll < 0.12) type = "rock";
  else if (roll < 0.22) type = "broken";
  else if (roll < 0.29) type = "gold";
  else if (roll < 0.34) type = "clock";

  let y = RUN_GROUND - 55;

  if (type === "rock") y = RUN_GROUND - 38;
  if (type === "clock") y = RUN_GROUND - 150;
  if (type === "gold") y = RUN_GROUND - 120;
  if (type === "broken") y = RUN_GROUND - 65;

  runObjects.push({
    x: 940,
    y,
    width: type === "rock" ? 48 : 38,
    height: type === "rock" ? 38 : 38,
    type,
    collected: false
  });
}


// Check collisions
function checkRunCollision(player, obj) {
  const px = player.x + 12;
  const py = player.y + 10;
  const pw = player.width - 24;
  const ph = player.height - 15;

  const ox = obj.x + 4;
  const oy = obj.y + 4;
  const ow = obj.width - 8;
  const oh = obj.height - 8;

  return (
    px < ox + ow &&
    px + pw > ox &&
    py < oy + oh &&
    py + ph > oy
  );
}


// Lose one life
function loseRunLife() {
  runLives--;

  document.getElementById("run-message").textContent =
    "Oops! Be careful, kutty ponnu! 💗";

  updateRunHUD();
}


// Finish the game
function endRunGame(won) {
  runActive = false;
  runRescuing = false;
  runWon = won;

  if (runAnimation) {
    cancelAnimationFrame(runAnimation);
    runAnimation = null;
  }

  document.getElementById("run-controls").classList.add("hidden");

  if (won) {
    document.getElementById("run-message").textContent =
      "YAYYYYY! Your kutty ponnu reached her boy! 🥹❤️🐼";

    document.getElementById("run-win-panel").classList.remove("hidden");

  } else {
    document.getElementById("run-message").textContent =
      "Your boy panda is still waiting! Try again! 🐼";

    document.getElementById("run-fail-panel").classList.remove("hidden");
  }

  drawRunScene();
}


/* --------------------------------
   DRAW THE GAME SCENE
-------------------------------- */

function drawRunScene() {
  const ctx = runCtx;
  const w = runCanvas.width;
  const h = runCanvas.height;

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#f7c9e5");
  sky.addColorStop(1, "#ffe8d6");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);


  // Clouds
  ctx.fillStyle = "rgba(255,255,255,0.8)";

  drawCloud(ctx, 100, 70);
  drawCloud(ctx, 390, 105);
  drawCloud(ctx, 650, 65);


  // Background hills
  ctx.fillStyle = "#efb2d0";

  ctx.beginPath();
  ctx.moveTo(0, 285);
  ctx.quadraticCurveTo(200, 205, 390, 285);
  ctx.quadraticCurveTo(610, 205, 900, 275);
  ctx.lineTo(900, h);
  ctx.lineTo(0, h);
  ctx.fill();


  // Ground
  ctx.fillStyle = "#8acb75";
  ctx.fillRect(0, RUN_GROUND, w, h - RUN_GROUND);

  ctx.fillStyle = "#6da957";
  ctx.fillRect(0, RUN_GROUND + 15, w, h - RUN_GROUND);


  // Ground decorations
  for (let i = 0; i < 20; i++) {
    const x = (i * 67 + 15) % w;

    ctx.fillStyle = "#fff0f7";
    ctx.beginPath();
    ctx.arc(x, RUN_GROUND + 30, 3, 0, Math.PI * 2);
    ctx.fill();
  }


  // Monster and boy panda cage
  drawRescueCage(ctx);


  // Collectibles and obstacles
  runObjects.forEach(obj => drawRunObject(ctx, obj));


  // Girl panda player
  drawGirlPanda(ctx);


  // Game hint
  ctx.fillStyle = "#9b3f70";
  ctx.font = "bold 16px Segoe UI";
  ctx.textAlign = "center";

  ctx.fillText(
    runRescuing
      ? "SHE'S RUNNING TO RESCUE HER BOY! ❤️"
      : "JUMP OVER ROCKS  •  COLLECT HEARTS",
    w / 2,
    28
  );
}


// Draw clouds
function drawCloud(ctx, x, y) {
  ctx.beginPath();

  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.arc(x + 25, y - 12, 30, 0, Math.PI * 2);
  ctx.arc(x + 55, y, 23, 0, Math.PI * 2);

  ctx.fill();
}


/* --------------------------------
   BOY PANDA AND MONSTER CAGE
-------------------------------- */

function drawRescueCage(ctx) {

  // Cage platform
  ctx.fillStyle = "#a86e83";
  ctx.fillRect(735, 250, 130, 115);


  // Monster
  ctx.fillStyle = "#5d315f";

  ctx.beginPath();
  ctx.arc(800, 205, 45, 0, Math.PI * 2);
  ctx.fill();


  // Monster horns
  ctx.fillStyle = "#fff0f5";

  ctx.beginPath();
  ctx.moveTo(766, 178);
  ctx.lineTo(750, 145);
  ctx.lineTo(785, 166);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(834, 178);
  ctx.lineTo(850, 145);
  ctx.lineTo(815, 166);
  ctx.fill();


  // Cage
  ctx.fillStyle = "#6f435c";
  ctx.fillRect(745, 255, 110, 110);


  // Boy panda body
  ctx.fillStyle = "#fff";

  ctx.beginPath();
  ctx.ellipse(800, 329, 27, 32, 0, 0, Math.PI * 2);
  ctx.fill();


  // Boy panda ears
  ctx.fillStyle = "#24202b";

  ctx.beginPath();
  ctx.arc(774, 267, 12, 0, Math.PI * 2);
  ctx.arc(826, 267, 12, 0, Math.PI * 2);
  ctx.fill();


  // Boy panda hood
  ctx.fillStyle = "#fff";

  ctx.beginPath();
  ctx.arc(800, 295, 35, 0, Math.PI * 2);
  ctx.fill();


  // Boy face photo
  drawFace(ctx, boyFace, 800, 295, 25);


  // Little panda feet
  ctx.fillStyle = "#24202b";

  ctx.beginPath();
  ctx.ellipse(780, 350, 11, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(820, 350, 11, 9, 0, 0, Math.PI * 2);
  ctx.fill();


  // Cage bars
  ctx.strokeStyle = "#e7d7e3";
  ctx.lineWidth = 7;

  [755, 780, 805, 830, 850].forEach(x => {
    ctx.beginPath();
    ctx.moveTo(x, 255);
    ctx.lineTo(x, 365);
    ctx.stroke();
  });


  // Cage border
  ctx.strokeStyle = "#d8a8c0";
  ctx.lineWidth = 8;
  ctx.strokeRect(745, 255, 110, 110);


  // Rescue message
  ctx.fillStyle = "#fff";
  ctx.font = "bold 15px Segoe UI";
  ctx.textAlign = "center";

  ctx.fillText("RESCUE HIM!", 800, 240);
}


/* --------------------------------
   GIRL PANDA PLAYER
-------------------------------- */

function drawGirlPanda(ctx) {
  const x = runPlayer.x;
  const y = runPlayer.y;

  ctx.save();

  // Make the girl panda slightly smaller
  ctx.translate(x, y);
  ctx.scale(0.82, 0.82);


  // Animated running legs
  const runCycle = runActive
    ? Math.sin(performance.now() / 85) * 8
    : 0;

  ctx.fillStyle = "#26232d";

  ctx.beginPath();
  ctx.ellipse(30, 88 + runCycle, 16, 10, -0.3, 0, Math.PI * 2);
  ctx.ellipse(65, 88 - runCycle, 16, 10, 0.3, 0, Math.PI * 2);
  ctx.fill();


  // Panda body
  ctx.fillStyle = "#fff";

  ctx.beginPath();
  ctx.ellipse(48, 65, 34, 37, 0, 0, Math.PI * 2);
  ctx.fill();


  // Arms
  ctx.fillStyle = "#26232d";

  ctx.beginPath();
  ctx.ellipse(12, 60, 13, 24, -0.5, 0, Math.PI * 2);
  ctx.ellipse(82, 57, 13, 22, 0.5, 0, Math.PI * 2);
  ctx.fill();


  // Panda hood
  ctx.fillStyle = "#fff";

  ctx.beginPath();
  ctx.arc(48, 25, 40, 0, Math.PI * 2);
  ctx.fill();


  // Ears
  ctx.fillStyle = "#26232d";

  ctx.beginPath();
  ctx.arc(17, -3, 15, 0, Math.PI * 2);
  ctx.arc(79, -3, 15, 0, Math.PI * 2);
  ctx.fill();


  // Girl face photo
  drawFace(ctx, girlFace, 48, 26, 34);


  // Pink scarf
  ctx.fillStyle = "#f47eae";

  ctx.beginPath();
  ctx.roundRect(15, 55, 65, 12, 6);
  ctx.fill();


  // Heart on tummy
  ctx.fillStyle = "#f05c98";
  ctx.font = "bold 24px Segoe UI";
  ctx.textAlign = "center";

  ctx.fillText("♥", 48, 82);

  ctx.restore();
}


/* --------------------------------
   DRAW PANDA FACE PHOTOS
-------------------------------- */

function drawFace(ctx, img, x, y, radius) {
  ctx.save();

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();

  if (img.complete && img.naturalWidth > 0) {
    const size = Math.min(img.naturalWidth, img.naturalHeight);

    const sx = (img.naturalWidth - size) / 2;
    const sy = (img.naturalHeight - size) / 2;

    ctx.drawImage(
      img,
      sx, sy, size, size,
      x - radius, y - radius,
      radius * 2, radius * 2
    );

  } else {
    // Temporary face colour while the photo loads
    ctx.fillStyle = "#f5c7a8";
    ctx.fillRect(
      x - radius,
      y - radius,
      radius * 2,
      radius * 2
    );
  }

  ctx.restore();


  // White circular photo border
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
}


/* --------------------------------
   HEARTS AND OBSTACLES
-------------------------------- */

function drawRunObject(ctx, obj) {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const symbols = {
    heart: "❤️",
    gold: "💛",
    clock: "⏰",
    broken: "💔",
    rock: "🪨"
  };

  ctx.font = obj.type === "rock"
    ? "38px Segoe UI"
    : "34px Segoe UI";

  ctx.fillText(symbols[obj.type], obj.x, obj.y);
}
