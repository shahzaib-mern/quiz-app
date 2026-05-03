class QuizApp {
    constructor() {
        this.questions = [];
        this.currentIndex = 0;
        this.userAnswers = [];
        this.timer = null;
        this.timeLeft = 60;
        this.quizActive = false;
        this.playerName = '';
        this.selectedCategory = '';
        this.selectedDifficulty = '';
        this.streak = 0;
        this.maxStreak = 0;
        this.categoryData = this.getCategoryData();
        this.init();
    }

    getCategoryData() {
        return {
            networking: [
                { id: 1, text: "What does TCP stand for?", options: ["Transmission Control Protocol", "Transfer Connection Protocol", "Transmission Central Protocol", "Traffic Control Protocol"], correct: 0, explanation: "TCP stands for Transmission Control Protocol, a core protocol of the Internet protocol suite." },
                { id: 2, text: "Which layer of the OSI model is responsible for routing?", options: ["Physical", "Data Link", "Network", "Transport"], correct: 2, explanation: "The Network layer (Layer 3) handles routing and logical addressing." },
                { id: 3, text: "What is the default port for HTTP?", options: ["21", "80", "443", "25"], correct: 1, explanation: "HTTP uses port 80 by default, while HTTPS uses port 443." },
                { id: 4, text: "Which protocol is used for secure web browsing?", options: ["HTTP", "FTP", "HTTPS", "SSH"], correct: 2, explanation: "HTTPS (HTTP Secure) encrypts data using TLS/SSL for secure browsing." },
                { id: 5, text: "What does IP stand for?", options: ["Internet Protocol", "Internal Program", "Interface Protocol", "Integrated Processor"], correct: 0, explanation: "IP stands for Internet Protocol, responsible for addressing and routing packets." },
                { id: 6, text: "Which device connects different networks together?", options: ["Switch", "Hub", "Router", "Modem"], correct: 2, explanation: "A router forwards data packets between computer networks based on IP addresses." },
                { id: 7, text: "What is the maximum transmission unit (MTU) for Ethernet?", options: ["500 bytes", "1500 bytes", "9000 bytes", "64 bytes"], correct: 1, explanation: "The standard MTU for Ethernet is 1500 bytes." },
                { id: 8, text: "Which protocol resolves domain names to IP addresses?", options: ["DHCP", "DNS", "ARP", "NAT"], correct: 1, explanation: "DNS (Domain Name System) translates human-readable domain names to IP addresses." },
                { id: 9, text: "What is a public IP address?", options: ["Local network address", "Unique address on internet", "Virtual address", "Broadcast address"], correct: 1, explanation: "A public IP is globally unique and reachable over the internet." },
                { id: 10, text: "Which is a connectionless protocol?", options: ["TCP", "UDP", "HTTP", "FTP"], correct: 1, explanation: "UDP is connectionless and does not guarantee delivery, unlike TCP." }
            ],
            webdev: [
                { id: 1, text: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correct: 0, explanation: "HTML stands for HyperText Markup Language, the standard for web pages." },
                { id: 2, text: "Which CSS property controls text size?", options: ["font-style", "text-size", "font-size", "text-style"], correct: 2, explanation: "font-size sets the size of the font in CSS." },
                { id: 3, text: "Which HTML tag is used to include JavaScript?", options: ["<js>", "<script>", "<javascript>", "<code>"], correct: 1, explanation: "The <script> tag is used to embed JavaScript in HTML." },
                { id: 4, text: "What is the correct CSS syntax?", options: ["{body: color=black;}", "body {color: black;}", "body: color=black;", "{body; color: black}"], correct: 1, explanation: "CSS syntax is: selector { property: value; }" },
                { id: 5, text: "Which method is used to select an element by ID in JavaScript?", options: ["querySelector", "getElementById", "getElementByClass", "selectId"], correct: 1, explanation: "document.getElementById() selects an element by its unique ID." },
                { id: 6, text: "What does DOM stand for?", options: ["Data Object Model", "Document Object Model", "Digital Ordinance Model", "Desktop Orientation Module"], correct: 1, explanation: "DOM stands for Document Object Model, representing the page structure." },
                { id: 7, text: "Which HTTP method is used to send data to a server?", options: ["GET", "POST", "DELETE", "HEAD"], correct: 1, explanation: "POST is used to submit data to be processed to a server." },
                { id: 8, text: "Which CSS framework uses a grid system with 'col' classes?", options: ["Tailwind", "Bootstrap", "Bulma", "Foundation"], correct: 1, explanation: "Bootstrap popularized the 12-column grid system with col-* classes." },
                { id: 9, text: "What is the purpose of 'localStorage' in JavaScript?", options: ["Store data on server", "Store data in browser", "Store cookies", "Cache images"], correct: 1, explanation: "localStorage stores key-value pairs persistently in the browser." },
                { id: 10, text: "Which symbol is used for jQuery?", options: ["&", "%", "$", "#"], correct: 2, explanation: "jQuery uses the $ symbol as its primary function identifier." }
            ],
            programming: [
                { id: 1, text: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correct: 1, explanation: "Binary search halves the search space each time, giving O(log n) complexity." },
                { id: 2, text: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "Linked List"], correct: 1, explanation: "Stack follows Last In First Out (LIFO) principle." },
                { id: 3, text: "What is the output of 2 + '2' in JavaScript?", options: ["4", "22", "NaN", "Error"], correct: 1, explanation: "JavaScript performs string concatenation when adding number to string." },
                { id: 4, text: "Which sorting algorithm has the best average case?", options: ["Bubble Sort", "Quick Sort", "Insertion Sort", "Selection Sort"], correct: 1, explanation: "Quick Sort has an average time complexity of O(n log n)." },
                { id: 5, text: "What does 'null' represent in programming?", options: ["Zero", "Empty string", "No value or object", "Undefined variable"], correct: 2, explanation: "null intentionally represents the absence of any object value." },
                { id: 6, text: "Which loop is best when the number of iterations is known?", options: ["while", "do-while", "for", "foreach"], correct: 2, explanation: "The 'for' loop is ideal when the iteration count is predetermined." },
                { id: 7, text: "What is recursion?", options: ["Loop inside loop", "Function calling itself", "Infinite loop", "Calling another function"], correct: 1, explanation: "Recursion is when a function calls itself to solve smaller instances." },
                { id: 8, text: "Which language is primarily used for Android development?", options: ["Swift", "Kotlin", "Python", "C#"], correct: 1, explanation: "Kotlin is the preferred language for modern Android development." },
                { id: 9, text: "What is an array?", options: ["Single variable", "Collection of elements", "Function type", "Loop structure"], correct: 1, explanation: "An array is a data structure that stores a collection of elements." },
                { id: 10, text: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Integration", "Application Process Integration", "Automated Programming Interface"], correct: 0, explanation: "API stands for Application Programming Interface, enabling software communication." }
            ],
            general: [
                { id: 1, text: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1, explanation: "Mars appears red due to iron oxide (rust) on its surface." },
                { id: 2, text: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2, explanation: "Au comes from the Latin word 'aurum' meaning gold." },
                { id: 3, text: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], correct: 1, explanation: "William Shakespeare wrote this famous tragedy around 1597." },
                { id: 4, text: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3, explanation: "The Pacific Ocean is the largest, covering more than 60 million square miles." },
                { id: 5, text: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2, explanation: "There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia." },
                { id: 6, text: "What is the speed of light approximately?", options: ["300,000 km/s", "150,000 km/s", "1,000 km/s", "30,000 km/s"], correct: 0, explanation: "Light travels at about 299,792 km/s (often rounded to 300,000 km/s)." },
                { id: 7, text: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2, explanation: "2 is the smallest and only even prime number." },
                { id: 8, text: "What is the capital of Japan?", options: ["Beijing", "Seoul", "Tokyo", "Bangkok"], correct: 2, explanation: "Tokyo is the capital and largest city of Japan." },
                { id: 9, text: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1, explanation: "Plants absorb CO2 during photosynthesis to produce glucose and oxygen." },
                { id: 10, text: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2, explanation: "World War II ended in 1945 with the surrender of Germany and Japan." }
            ]
        };
    }

    init() {
        this.bindEvents();
        this.showScreen('welcomeScreen');
    }

    bindEvents() {
        // Welcome
        document.getElementById('startBtn').addEventListener('click', () => this.goToCategories());

        // Category selection
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => this.selectCategory(card.dataset.category));
        });
        document.getElementById('backToWelcome').addEventListener('click', () => this.showScreen('welcomeScreen'));

        // Difficulty selection
        document.querySelectorAll('.difficulty-card').forEach(card => {
            card.addEventListener('click', () => this.selectDifficulty(card.dataset.difficulty));
        });
        document.getElementById('backToCategory').addEventListener('click', () => this.showScreen('categoryScreen'));

        // Quiz navigation
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevBtn').addEventListener('click', () => this.prevQuestion());
        document.getElementById('submitBtn').addEventListener('click', () => this.submitQuiz());

        // Result actions
        document.getElementById('restartBtn').addEventListener('click', () => this.restartQuiz());
        document.getElementById('reviewBtn').addEventListener('click', () => this.showReview());
        document.getElementById('leaderboardBtn').addEventListener('click', () => this.showLeaderboard());
        document.getElementById('backToResult').addEventListener('click', () => this.showScreen('resultArea'));
        document.getElementById('backToResultFromLb').addEventListener('click', () => this.showScreen('resultArea'));
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
        document.getElementById(screenId).style.display = 'block';
    }

    goToCategories() {
        const nameInput = document.getElementById('playerName').value.trim();
        this.playerName = nameInput || 'Anonymous';
        this.showScreen('categoryScreen');
    }

    selectCategory(category) {
        this.selectedCategory = category;
        const names = { networking: 'Networking', webdev: 'Web Development', programming: 'Programming', general: 'General Knowledge' };
        document.getElementById('categoryDisplay').innerHTML = `<i class="fas fa-tag"></i> ${names[category]}`;
        this.showScreen('difficultyScreen');
    }

    selectDifficulty(difficulty) {
        this.selectedDifficulty = difficulty;
        const diffNames = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
        document.getElementById('difficultyDisplay').innerHTML = `<i class="fas fa-signal"></i> ${diffNames[difficulty]}`;
        
        const timeMap = { easy: 90, medium: 60, hard: 45 };
        this.timeLeft = timeMap[difficulty];
        
        this.questions = [...this.categoryData[this.selectedCategory]];
        this.startQuiz();
    }

    startQuiz() {
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.currentIndex = 0;
        this.streak = 0;
        this.maxStreak = 0;
        this.quizActive = true;
        this.showScreen('quizArea');
        this.startTimer();
        this.renderQuestion();
        this.updateProgress();
        this.renderPalette();
    }

    startTimer() {
        if (this.timer) clearInterval(this.timer);
        this.updateTimerDisplay();
        this.timer = setInterval(() => {
            if (!this.quizActive) return;
            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.submitQuiz();
            } else {
                this.timeLeft--;
                this.updateTimerDisplay();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        const timerEl = document.getElementById('timerDisplay');
        timerEl.innerHTML = `<i class="fas fa-hourglass-half"></i> ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        timerEl.style.color = this.timeLeft <= 10 ? '#dc3545' : 'white';
    }

    renderQuestion() {
        const q = this.questions[this.currentIndex];
        document.getElementById('questionText').innerHTML = `<i class="fas fa-question-circle"></i> ${q.text}`;
        
        const container = document.getElementById('optionsContainer');
        container.innerHTML = q.options.map((opt, idx) => `
            <div class="option ${this.userAnswers[this.currentIndex] === idx ? 'selected' : ''}" data-opt-index="${idx}">
                <span class="option-prefix">${String.fromCharCode(65+idx)}.</span>
                <span>${opt}</span>
            </div>
        `).join('');

        document.querySelectorAll('.option').forEach(opt => {
            opt.addEventListener('click', () => this.selectOption(parseInt(opt.dataset.optIndex)));
        });

        document.getElementById('prevBtn').disabled = this.currentIndex === 0;
        const isLast = this.currentIndex === this.questions.length - 1;
        document.getElementById('nextBtn').style.display = isLast ? 'none' : 'inline-flex';
        document.getElementById('submitBtn').style.display = isLast ? 'inline-flex' : 'none';
        
        this.updateProgress();
        this.updatePalette();
    }

    selectOption(optIndex) {
        this.userAnswers[this.currentIndex] = optIndex;
        this.renderQuestion();
        this.updatePalette();
    }

    nextQuestion() {
        if (this.currentIndex < this.questions.length - 1) {
            this.currentIndex++;
            this.renderQuestion();
        }
    }

    prevQuestion() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.renderQuestion();
        }
    }

    jumpToQuestion(index) {
        this.currentIndex = index;
        this.renderQuestion();
    }

    renderPalette() {
        const palette = document.getElementById('questionPalette');
        palette.innerHTML = '';
        for (let i = 0; i < this.questions.length; i++) {
            const btn = document.createElement('button');
            btn.textContent = i + 1;
            btn.addEventListener('click', () => this.jumpToQuestion(i));
            palette.appendChild(btn);
        }
        this.updatePalette();
    }

    updatePalette() {
        const buttons = document.querySelectorAll('#questionPalette button');
        buttons.forEach((btn, idx) => {
            btn.className = '';
            if (idx === this.currentIndex) btn.classList.add('current');
            else if (this.userAnswers[idx] !== null) btn.classList.add('answered');
        });
    }

    updateProgress() {
        const percent = ((this.currentIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressBar').style.width = `${percent}%`;
        document.getElementById('questionCounter').textContent = `Question ${this.currentIndex + 1} / ${this.questions.length}`;
        
        const answered = this.userAnswers.filter(a => a !== null).length;
        document.getElementById('scoreDisplay').innerHTML = `<i class="fas fa-star"></i> Score: ${answered * 10}`;
        document.getElementById('streakDisplay').innerHTML = `<i class="fas fa-fire"></i> Streak: ${this.streak}`;
    }

    submitQuiz() {
        this.quizActive = false;
        clearInterval(this.timer);
        
        let score = 0;
        this.streak = 0;
        this.maxStreak = 0;
        
        this.userAnswers.forEach((ans, idx) => {
            if (ans !== null && ans === this.questions[idx].correct) {
                score += 10;
                this.streak++;
                if (this.streak > this.maxStreak) this.maxStreak = this.streak;
            } else {
                this.streak = 0;
            }
        });
        
        this.saveScore(score);
        this.showResults(score);
    }

    showResults(score) {
        this.showScreen('resultArea');
        const names = { networking: 'Networking', webdev: 'Web Development', programming: 'Programming', general: 'General Knowledge' };
        const diffNames = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
        
        document.getElementById('resultCategory').innerHTML = `<i class="fas fa-tag"></i> ${names[this.selectedCategory]}`;
        document.getElementById('resultDifficulty').innerHTML = `<i class="fas fa-signal"></i> ${diffNames[this.selectedDifficulty]}`;
        
        const maxScore = this.questions.length * 10;
        const percent = Math.round((score / maxScore) * 100);
        const correctCount = score / 10;
        
        document.getElementById('finalScore').innerHTML = `${score} <span style="font-size:28px; color:#888">/ ${maxScore}</span>`;
        document.getElementById('scoreDetails').innerHTML = `
            <div><strong>${percent}%</strong> Accuracy</div>
            <div>You answered <strong>${correctCount}</strong> out of <strong>${this.questions.length}</strong> correctly</div>
            <div><i class="fas fa-fire"></i> Best Streak: <strong>${this.maxStreak}</strong></div>
            <div><i class="fas fa-clock"></i> Time remaining: <strong>${this.timeLeft}s</strong></div>
        `;
        
        const badgeEl = document.getElementById('performanceBadge');
        if (percent >= 90) {
            badgeEl.innerHTML = `<span class="badge-gold"><i class="fas fa-crown"></i> Outstanding! Gold Rank</span>`;
        } else if (percent >= 70) {
            badgeEl.innerHTML = `<span class="badge-silver"><i class="fas fa-medal"></i> Great Job! Silver Rank</span>`;
        } else if (percent >= 50) {
            badgeEl.innerHTML = `<span class="badge-bronze"><i class="fas fa-award"></i> Good Effort! Bronze Rank</span>`;
        } else {
            badgeEl.innerHTML = `<span class="badge-participation"><i class="fas fa-thumbs-up"></i> Keep Practicing!</span>`;
        }
    }

    showReview() {
        this.showScreen('reviewArea');
        const list = document.getElementById('reviewList');
        list.innerHTML = '';
        
        this.questions.forEach((q, idx) => {
            const userAns = this.userAnswers[idx];
            const isCorrect = userAns === q.correct;
            const item = document.createElement('div');
            item.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
            
            const userText = userAns !== null ? q.options[userAns] : 'No answer';
            const correctText = q.options[q.correct];
            
            item.innerHTML = `
                <div class="review-item-header">
                    <h4>Question ${idx + 1}</h4>
                    <span class="review-status ${isCorrect ? 'correct' : 'wrong'}">
                        <i class="fas fa-${isCorrect ? 'check' : 'times'}"></i> ${isCorrect ? 'Correct' : 'Wrong'}
                    </span>
                </div>
                <div class="review-question">${q.text}</div>
                <div class="review-answer"><strong>Your answer:</strong> ${userText}</div>
                <div class="review-answer"><strong>Correct answer:</strong> ${correctText}</div>
                <div class="review-explanation"><i class="fas fa-lightbulb"></i> ${q.explanation}</div>
            `;
            list.appendChild(item);
        });
    }

    showLeaderboard() {
        this.showScreen('leaderboardArea');
        const tbody = document.getElementById('leaderboardBody');
        const empty = document.getElementById('leaderboardEmpty');
        const scores = this.getScores();
        
        if (scores.length === 0) {
            tbody.innerHTML = '';
            empty.style.display = 'block';
            return;
        }
        
        empty.style.display = 'none';
        tbody.innerHTML = scores.map((s, i) => `
            <tr>
                <td class="rank-${i < 3 ? (i+1) : ''}">${i + 1}</td>
                <td>${this.escapeHtml(s.name)}</td>
                <td>${s.category}</td>
                <td><span class="diff-badge ${s.difficulty}">${s.difficulty.charAt(0).toUpperCase() + s.difficulty.slice(1)}</span></td>
                <td><strong>${s.score}</strong></td>
                <td>${s.date}</td>
            </tr>
        `).join('');
    }

    saveScore(score) {
        const scores = this.getScores();
        const names = { networking: 'Networking', webdev: 'Web Development', programming: 'Programming', general: 'General Knowledge' };
        const diffNames = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
        
        scores.push({
            name: this.playerName,
            category: names[this.selectedCategory],
            difficulty: this.selectedDifficulty,
            score: score,
            date: new Date().toLocaleDateString()
        });
        
        scores.sort((a, b) => b.score - a.score);
        const topScores = scores.slice(0, 20);
        localStorage.setItem('quizmaster_scores', JSON.stringify(topScores));
    }

    getScores() {
        try {
            return JSON.parse(localStorage.getItem('quizmaster_scores')) || [];
        } catch {
            return [];
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    restartQuiz() {
        this.showScreen('welcomeScreen');
    }
}

new QuizApp();

