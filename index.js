// --- SCREEN MANAGER ---
function enterMathPlanet() {
    const hero = document.getElementById('welcome-hero');
    const playground = document.getElementById('math-playground-screen');

    hero.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => {
        hero.style.display = 'none';
        playground.style.display = 'block';
        playground.style.animation = 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) both';
    }, 300);
}

function goBackToWelcome() {
    const hero = document.getElementById('welcome-hero');
    const playground = document.getElementById('math-playground-screen');

    playground.style.display = 'none';
    hero.style.display = 'flex';
    hero.style.animation = 'popIn 0.4s ease both';
}

// --- FULL SCREEN ERROR OVERLAY CONTROLS ---
function showErrorModal(message, customEmoji = "🙈") {
    const modal = document.getElementById('kids-error-modal');
    document.getElementById('error-message-text').innerText = message;
    document.querySelector('.error-emoji').innerText = customEmoji;
    modal.style.display = 'flex';
}

function closeErrorModal() {
    document.getElementById('kids-error-modal').style.display = 'none';
    startMathWizard(); // Error band hote hi game dobara khulegi
}

// --- MAGIC WIZARD PROMPT LOGIC ---
function startMathWizard() {
    const container = document.getElementById('playground-display');
    
    let mode = prompt(
        "🌈✨ WELCOME LITTLE SUPERSTAR! ✨🌈\n\n" +
        "Which Magical Math Game do you want to play today? 🎉\n" +
        "Type 1, 2, or 3 below: 👇\n\n" +
        "🚀 1) COUNTING GAME (1, 2, 3... Go!) \n" +
        "🛑 2) COUNTDOWN GAME (10, 9, 8... Blast Off!) \n" +
        "🌟 3) MAGIC TABLE GAME (Learn Multiplications!)"
    );

    if (mode === null) return; 
    mode = mode.trim().toLowerCase();

    // --- GAME 1: FORWARD COUNTING ---
    if (mode === "1" || mode === "counting" || mode === "forward" || mode === "forword") {
        let start = parseInt(prompt("🔢 Green Signal! 🟢 Where should our Counting START? (e.g., 1):"));
        let end = parseInt(prompt("🏁 Destination! 🔴 Where should our Counting END? (e.g., 20):"));

        if (isNaN(start) || isNaN(end) || start > end) {
            showErrorModal("Oh No! 🙈 Start number chota aur End number bara hona chahiye. Dobara koshish karein champion! 💖", "🤖");
            return;
        }

        container.innerHTML = `<h3 style="color:#00dfd8; margin-bottom:15px; font-size:22px; text-shadow: 0 0 10px #00dfd8;">🚀 Super Forward Counting (${start} to ${end})</h3><div id="badge-container"></div>`;
        const box = document.getElementById('badge-container');

        for (let i = start; i <= end; i++) {
            const span = document.createElement('span');
            span.className = 'number-badge';
            span.style.animationDelay = `${(i - start) * 0.04}s`;
            span.innerText = i;
            box.appendChild(span);
        }
    }

    // --- GAME 2: BACKWARD COUNTING ---
    else if (mode === "2" || mode === "countdown" || mode === "backward" || mode === "backbord") {
        let start = parseInt(prompt("🚀 Space Rocket! 🛰️ Enter the BIG start number to countdown (e.g., 20):"));
        let end = parseInt(prompt("🌍 Landing Planet! 🪐 Enter the SMALL end number (e.g., 1):"));

        if (isNaN(start) || isNaN(end) || start < end) {
            showErrorModal("Wait! 😮 Countdown game me pehla number hamesha BARA hona chahiye! Let's do it again! 💪", "🚀");
            return;
        }

        container.innerHTML = `<h3 style="color:#ff007f; margin-bottom:15px; font-size:22px; text-shadow: 0 0 10px #ff007f;">🛑 Space Countdown (${start} to ${end})</h3><div id="badge-container"></div>`;
        const box = document.getElementById('badge-container');

        for (let i = start; i >= end; i--) {
            const span = document.createElement('span');
            span.className = 'number-badge';
            span.style.background = 'linear-gradient(135deg, rgba(244,63,94,0.35), rgba(244,63,94,0.1))';
            span.style.borderColor = '#ff007f';
            span.style.boxShadow = '0 5px 15px rgba(255,0,127,0.4)';
            span.style.animationDelay = `${(start - i) * 0.04}s`;
            span.innerText = i;
            box.appendChild(span);
        }
    }

    // --- GAME 3: MULTIPLICATION TABLE ---
    else if (mode === "3" || mode === "table") {
        let tableNum = parseInt(prompt("🔮 Magic Wand! 🪄 Which number's table do you want to unlock? (e.g., 5):"));
        let start = parseInt(prompt("🎬 Action! Start table from which number? (Press Enter for 1):") || 1);
        let end = parseInt(prompt("🏁 Finish Line! End table at which number? (Press Enter for 10):") || 10);

        if (isNaN(tableNum) || isNaN(start) || isNaN(end) || start > end) {
            showErrorModal("Oopsie! 🤖 Aapne numbers theek nahi likhe. Dobara koshish karein wizard! 🏆", "🔮");
            return;
        }

        container.innerHTML = `<h3 style="color:#ffe600; margin-bottom:15px; font-size:22px; text-shadow: 0 0 10px #ffe600;">🌟 Magic Table of ${tableNum}</h3>`;
        
        for (let i = start; i <= end; i++) {
            const div = document.createElement('div');
            div.className = 'table-row';
            div.style.color = i % 2 === 0 ? '#00dfd8' : '#ffe600';
            div.style.animationDelay = `${(i - start) * 0.07}s`;
            div.innerText = `⚡ ${tableNum}  ×  ${i}  =  ${tableNum * i} ⚡`;
            container.appendChild(div);
        }
    } 
    else {
        showErrorModal("Oh ho! 🐱 Wrong game code typed. Please type 1, 2, or 3 next time superstar! ⭐", "🐱");
    }
}