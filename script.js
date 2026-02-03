const typingText = document.getElementById("typing-text");
const inputField = document.getElementById("input-field");
const timerTag = document.getElementById("timer");
const timerLabel = document.getElementById("timer-label");
const wpmTag = document.getElementById("wpm");
const accuracyTag = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart-btn");
const pauseBtn = document.getElementById("pause-btn");
const endBtn = document.getElementById("end-btn");
const resumeBtn = document.getElementById("resume-btn");
const typingAreaWrapper = document.querySelector(".typing-area-wrapper");
const overlay = document.getElementById("overlay");
const overlayText = overlay.querySelector("p");
const pauseOverlay = document.getElementById("pause-overlay");
const modeSelect = document.getElementById("mode");
const difficultySelect = document.getElementById("difficulty");
const wordCountSelect = document.getElementById("word-count");
const wordCountGroup = document.getElementById("word-count-group");
const themeBtn = document.getElementById("theme-btn");
const themeIcon = themeBtn.querySelector("i");

let timer;
let maxTime = 60;
let timeLeft = maxTime;
let timeElapsed = 0;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;
let isPaused = false;
let isGameEnded = false;
let currentMode = "timed"; // 'timed' or 'practice'
let currentDifficulty = "medium";
let currentWordCount = 25;

const wordBank = {
    easy: [
        "the", "be", "of", "and", "a", "to", "in", "he", "have", "it", "that", "for", "they", "I", "with", "as", "not", "on", "she", "at", "by", "this", "we", "you", "do", "but", "from", "or", "which", "one", "would", "all", "will", "there", "say", "who", "make", "when", "can", "more", "if", "no", "man", "out", "other", "so", "what", "time", "up", "go", "about", "than", "into", "could", "state", "only", "new", "year", "some", "take", "come", "these", "know", "see", "use", "get", "like", "then", "first", "any", "work", "now", "may", "such", "give", "over", "think", "most", "even", "find", "day", "also", "after", "way", "many", "must", "look", "before", "great", "back", "through", "long", "where", "much", "should", "well", "people", "down", "own", "just", "because", "good", "each", "those", "feel", "seem", "how", "high", "too", "place", "little", "world", "very", "still", "nation", "hand", "old", "life", "tell", "write", "become", "here", "show", "house", "both", "between", "need", "mean", "call", "develop", "under", "last", "right", "move", "thing", "general", "school", "never", "same", "another", "begin", "while", "number", "part", "turn", "real", "leave", "might", "want", "point", "form", "off", "child", "few", "small", "since", "against", "ask", "late", "home", "interest", "large", "person", "end", "open", "public", "follow", "during", "present", "without", "again", "hold", "govern", "around", "possible", "head", "consider", "word", "program", "problem", "however", "lead", "system", "set", "order", "eye", "plan", "run", "keep", "face", "fact", "group", "play", "stand", "increase", "early", "course", "change", "help", "line"
    ],
    medium: [
        "algorithm", "application", "bandwidth", "browser", "byte", "cache", "compiler", "database", "debug", "encryption", "ethernet", "firewall", "firmware", "gigabyte", "hardware", "interface", "kernel", "latency", "linux", "malware", "memory", "modem", "monitor", "network", "operating", "packet", "password", "peripheral", "phishing", "platform", "processor", "protocol", "python", "router", "server", "software", "source", "storage", "syntax", "system", "terminal", "traffic", "virtual", "virus", "web", "wireless", "binary", "cloud", "code", "cookie", "cyber", "data", "digital", "domain", "download", "email", "file", "hacker", "host", "html", "http", "icon", "input", "internet", "java", "link", "login", "loop", "media", "mouse", "node", "offline", "online", "output", "page", "path", "pixel", "port", "program", "query", "queue", "random", "robot", "root", "scan", "script", "search", "security", "site", "spam", "stack", "status", "stream", "surf", "tag", "tech", "text", "token", "trojan", "upload", "url", "user", "video", "view", "wifi", "window", "zip"
    ],
    hard: [
        "function", "return", "const", "let", "var", "if", "else", "for", "while", "switch", "case", "break", "continue", "try", "catch", "finally", "throw", "class", "extends", "super", "this", "new", "import", "export", "default", "async", "await", "yield", "void", "typeof", "instanceof", "in", "of", "delete", "debugger", "arguments", "eval", "null", "undefined", "true", "false", "NaN", "Infinity", "Array", "Object", "String", "Number", "Boolean", "RegExp", "Date", "Math", "JSON", "Promise", "Map", "Set", "WeakMap", "WeakSet", "Symbol", "Error", "document", "window", "console", "navigator", "location", "history", "localStorage", "sessionStorage", "fetch", "XMLHttpRequest", "setTimeout", "setInterval", "clearTimeout", "clearInterval", "addEventListener", "removeEventListener", "querySelector", "getElementById", "createElement", "appendChild", "removeChild", "classList", "innerHTML", "innerText", "textContent", "style", "canvas", "context", "requestAnimationFrame", "prototype", "constructor", "__proto__", "call", "apply", "bind", "map", "filter", "reduce", "forEach", "find", "findIndex", "includes", "indexOf", "slice", "splice", "push", "pop", "shift", "unshift", "join", "split", "concat", "sort", "reverse", "keys", "values", "entries", "from", "isArray"
    ]
};

// Theme Management
function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') !== 'light';
    if (isDark) {
        document.body.setAttribute('data-theme', 'light');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        document.body.removeAttribute('data-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

function generateText(difficulty, count) {
    const words = wordBank[difficulty];
    let result = [];
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * words.length);
        result.push(words[randomIndex]);
    }
    return result.join(" ");
}

function loadParagraph() {
    // If mode is timed, we need a lot of words (e.g., 100)
    // If mode is practice, we use currentWordCount
    const count = currentMode === 'timed' ? 100 : currentWordCount;
    
    const text = generateText(currentDifficulty, count);
    
    typingText.innerHTML = "";
    text.split("").forEach(char => {
        let span = `<span>${char}</span>`;
        typingText.innerHTML += span;
    });
    typingText.querySelectorAll("span")[0].classList.add("active");
    
    // Reset focus handlers
    document.addEventListener("keydown", () => {
        if (!isPaused && !isGameEnded) inputField.focus();
    });
    typingText.addEventListener("click", () => {
        if (!isPaused && !isGameEnded) inputField.focus();
    });
}

function initTyping() {
    let characters = typingText.querySelectorAll("span");
    let typedChar = inputField.value.split("")[charIndex];

    if (isPaused || isGameEnded) return;

    if (charIndex < characters.length && (currentMode === 'practice' || timeLeft > 0)) {
        if (!isTyping) {
            timer = setInterval(initTimer, 1000);
            isTyping = true;
            pauseBtn.disabled = false;
            endBtn.disabled = false;
            modeSelect.disabled = true;
            difficultySelect.disabled = true;
            wordCountSelect.disabled = true;
        }
        
        // Handle Backspace
        if (typedChar == null) {
            if (charIndex > 0) {
                charIndex--;
                if (characters[charIndex].classList.contains("incorrect")) {
                    mistakes--;
                }
                characters[charIndex].classList.remove("correct", "incorrect");
            }
        } else {
            if (characters[charIndex].innerText === typedChar) {
                characters[charIndex].classList.add("correct");
            } else {
                mistakes++;
                characters[charIndex].classList.add("incorrect");
            }
            charIndex++;
        }
        
        characters.forEach(span => span.classList.remove("active"));
        if (charIndex < characters.length) {
            characters[charIndex].classList.add("active");
        } else {
            // Finished paragraph
            endGame();
        }

        // Calculate WPM and Accuracy
        let currentTime = currentMode === 'timed' ? (maxTime - timeLeft) : timeElapsed;
        if (currentTime === 0) currentTime = 1;

        let wpm = Math.round(((charIndex - mistakes) / 5) / (currentTime / 60));
        wpm = wpm < 0 || !wpm || wpm === Infinity ? 0 : wpm;
        
        wpmTag.innerText = wpm;
        
        let accuracy = Math.floor(((charIndex - mistakes) / charIndex) * 100);
        accuracy = accuracy < 0 || !accuracy || accuracy === Infinity ? 100 : accuracy;
        accuracyTag.innerText = `${accuracy}%`;
    } else {
        endGame();
        inputField.value = "";
    }
}

function initTimer() {
    if (currentMode === 'timed') {
        if (timeLeft > 0) {
            timeLeft--;
            timerTag.innerText = `${timeLeft}s`;
        } else {
            endGame();
        }
    } else {
        timeElapsed++;
        timerTag.innerText = `${timeElapsed}s`;
    }
}

function resetGame() {
    // Reset State
    currentMode = modeSelect.value;
    currentDifficulty = difficultySelect.value;
    currentWordCount = parseInt(wordCountSelect.value);
    
    // Toggle Word Count Visibility
    if (currentMode === 'practice') {
        wordCountGroup.style.display = 'flex';
    } else {
        wordCountGroup.style.display = 'none';
    }

    loadParagraph();
    clearInterval(timer);
    
    timeLeft = maxTime;
    timeElapsed = 0;
    charIndex = mistakes = 0;
    isTyping = false;
    isPaused = false;
    isGameEnded = false;
    
    inputField.value = "";
    inputField.disabled = false;
    
    // Reset UI
    if (currentMode === 'timed') {
        timerLabel.innerText = "Time Left";
        timerTag.innerText = `${maxTime}s`;
    } else {
        timerLabel.innerText = "Time Elapsed";
        timerTag.innerText = "0s";
    }
    
    wpmTag.innerText = 0;
    accuracyTag.innerText = "100%";
    
    pauseBtn.disabled = true;
    endBtn.disabled = true;
    modeSelect.disabled = false;
    difficultySelect.disabled = false;
    wordCountSelect.disabled = false;
    
    pauseOverlay.classList.add("hidden");
    typingAreaWrapper.classList.remove("blur");
    overlayText.innerText = "Click here to focus";
    
    // Reset classes
    const characters = typingText.querySelectorAll("span");
    characters.forEach(span => span.classList.remove("correct", "incorrect", "active"));
    if(characters.length > 0) characters[0].classList.add("active");
    
    inputField.focus();
}

function pauseGame() {
    if (!isTyping || isPaused || isGameEnded) return;
    clearInterval(timer);
    isPaused = true;
    inputField.disabled = true;
    pauseOverlay.classList.remove("hidden");
    pauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    pauseBtn.title = "Resume";
}

function resumeGame() {
    if (!isPaused || isGameEnded) return;
    timer = setInterval(initTimer, 1000);
    isPaused = false;
    inputField.disabled = false;
    pauseOverlay.classList.add("hidden");
    pauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    pauseBtn.title = "Pause";
    inputField.focus();
}

function endGame() {
    clearInterval(timer);
    isTyping = false;
    isGameEnded = true;
    inputField.disabled = true;
    pauseBtn.disabled = true;
    endBtn.disabled = true;
    modeSelect.disabled = false;
    difficultySelect.disabled = false;
    wordCountSelect.disabled = false;
    
    // Show finished state
    typingAreaWrapper.classList.add("blur");
    overlayText.innerText = "Session Complete! Check your stats above.";
}

// Event Listeners
inputField.addEventListener("input", initTyping);
restartBtn.addEventListener("click", resetGame);

pauseBtn.addEventListener("click", () => {
    if (isPaused) resumeGame();
    else pauseGame();
});

resumeBtn.addEventListener("click", resumeGame);

endBtn.addEventListener("click", endGame);

modeSelect.addEventListener("change", resetGame);
difficultySelect.addEventListener("change", resetGame);
wordCountSelect.addEventListener("change", resetGame);

themeBtn.addEventListener("click", toggleTheme);

// Focus handling
inputField.addEventListener("focus", () => {
    if (!isPaused && !isGameEnded) typingAreaWrapper.classList.remove("blur");
});

inputField.addEventListener("blur", () => {
    if (!isPaused && !isGameEnded) {
        typingAreaWrapper.classList.add("blur");
    }
});

overlay.addEventListener("click", () => {
    if (!isPaused && !isGameEnded) inputField.focus();
});

// Initialize (Initial call to resetGame to set up UI correctly)
resetGame();
