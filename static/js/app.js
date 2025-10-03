class TypingSpeedTest {
    constructor() {
        this.currentText = '';
        this.startTime = null;
        this.testActive = false;
        this.timer = null;
        this.testMode = 'normal'; // 'normal' or 'timed'
        this.timeRemaining = 60; // For 60-second tests
        this.timedOut = false;
        this.textWords = []; // Store text as words for progressive display
        this.displayWords = []; // Words currently shown
        this.wordsPerLine = 10; // Approximate words per line
        this.displayLines = 4; // Number of lines to show at once
        
        // Player stats system
        this.playerStats = this.loadPlayerStats();
        this.currentStreak = 0;
        this.sessionPoints = 0;
        
        // Survival mode properties
        this.lives = 3;
        this.maxLives = 3;
        this.mistakeCount = 0;
        this.lastTypedLength = 0;
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateActiveNavLink();
        this.updateStatsDisplay();
        this.initializeSoundEffects();
    }
    
    setupProgressiveText() {
        // Split text into words for progressive display
        this.textWords = this.currentText.split(' ');
        
        // Calculate how many words to show initially
        const initialWordsCount = Math.min(this.wordsPerLine * this.displayLines, this.textWords.length);
        this.displayWords = this.textWords.slice(0, initialWordsCount);
        
        // Create the display text from current words
        const displayText = this.displayWords.join(' ');
        
        // Update display with windowed text
        this.elements.textDisplay.innerHTML = `
            <div class="text-window">
                <div class="current-line-highlight" style="top: 0;"></div>
                <div class="text-content">${this.highlightText(displayText, '')}</div>
            </div>
        `;
    }
    
    updateProgressiveDisplay(typedText) {
        // Calculate how many characters have been typed
        const typedLength = typedText.length;
        
        // Find current position in the full text
        let currentWordIndex = 0;
        let charCount = 0;
        
        for (let i = 0; i < this.textWords.length; i++) {
            const wordWithSpace = this.textWords[i] + (i < this.textWords.length - 1 ? ' ' : '');
            if (charCount + wordWithSpace.length > typedLength) {
                currentWordIndex = i;
                break;
            }
            charCount += wordWithSpace.length;
            currentWordIndex = i + 1;
        }
        
        // Calculate which words to display (show current line + next few lines)
        const currentLine = Math.floor(currentWordIndex / this.wordsPerLine);
        const startWordIndex = currentLine * this.wordsPerLine;
        const endWordIndex = Math.min(this.textWords.length, startWordIndex + (this.wordsPerLine * this.displayLines));
        
        // Update display words
        const newDisplayWords = this.textWords.slice(startWordIndex, endWordIndex);
        this.displayWords = newDisplayWords;
        
        // Get the display text and adjust typed text for highlighting
        const displayText = this.displayWords.join(' ');
        const displayStartChar = this.textWords.slice(0, startWordIndex).join(' ').length + (startWordIndex > 0 ? 1 : 0);
        const adjustedTypedText = typedText.substring(displayStartChar);
        
        // Calculate current line position for highlight
        const currentLineInDisplay = Math.floor((currentWordIndex - startWordIndex) / this.wordsPerLine);
        const highlightTop = currentLineInDisplay * 2.2; // 2.2rem per line
        
        // Update display
        this.elements.textDisplay.innerHTML = `
            <div class="text-window">
                <div class="current-line-highlight" style="top: ${highlightTop}rem;"></div>
                <div class="text-content">${this.highlightText(displayText, adjustedTypedText)}</div>
            </div>
        `;
    }
    
    updateProgressiveDisplay(typedText) {
        // Calculate how many characters have been typed
        const typedLength = typedText.length;
        
        // Find current position in the full text
        let currentWordIndex = 0;
        let charCount = 0;
        
        for (let i = 0; i < this.textWords.length; i++) {
            const wordWithSpace = this.textWords[i] + (i < this.textWords.length - 1 ? ' ' : '');
            if (charCount + wordWithSpace.length > typedLength) {
                currentWordIndex = i;
                break;
            }
            charCount += wordWithSpace.length;
            currentWordIndex = i + 1;
        }
        
        // Calculate which words to display (centered around current position)
        const startWordIndex = Math.max(0, currentWordIndex - this.wordsPerLine);
        const endWordIndex = Math.min(this.textWords.length, startWordIndex + (this.wordsPerLine * this.displayLines));
        
        // Update display words if needed
        const newDisplayWords = this.textWords.slice(startWordIndex, endWordIndex);
        if (newDisplayWords.join(' ') !== this.displayWords.join(' ')) {
            this.displayWords = newDisplayWords;
            
            // Get the display text and adjust typed text for highlighting
            const displayText = this.displayWords.join(' ');
            const displayStartChar = this.textWords.slice(0, startWordIndex).join(' ').length + (startWordIndex > 0 ? 1 : 0);
            const adjustedTypedText = typedText.substring(displayStartChar);
            
            // Calculate current line position for highlight
            const currentLineInDisplay = Math.floor((currentWordIndex - startWordIndex) / this.wordsPerLine);
            const highlightTop = currentLineInDisplay * 2.2; // 2.2rem per line
            
            // Update display
            this.elements.textDisplay.innerHTML = `
                <div class="text-window">
                    <div class="current-line-highlight" style="top: ${highlightTop}rem;"></div>
                    <div class="text-content">${this.highlightText(displayText, adjustedTypedText)}</div>
                </div>
            `;
        } else {
            // Just update highlighting without changing displayed words
            const displayText = this.displayWords.join(' ');
            const displayStartChar = this.textWords.slice(0, startWordIndex).join(' ').length + (startWordIndex > 0 ? 1 : 0);
            const adjustedTypedText = typedText.substring(displayStartChar);
            
            const currentLineInDisplay = Math.floor((currentWordIndex - startWordIndex) / this.wordsPerLine);
            const highlightTop = currentLineInDisplay * 2.2;
            
            const textContent = this.elements.textDisplay.querySelector('.text-content');
            const highlight = this.elements.textDisplay.querySelector('.current-line-highlight');
            
            if (textContent) textContent.innerHTML = this.highlightText(displayText, adjustedTypedText);
            if (highlight) highlight.style.top = `${highlightTop}rem`;
        }
    }
    
    async startNewTest() {imer = null;
        this.testMode = 'normal'; // 'normal' or 'timed'
        this.timeRemaining = 60; // For 60-second tests
        this.timedOut = false;
        this.textWords = []; // Store text as words for progressive display
        this.displayWords = []; // Words currently shown
        this.wordsPerLine = 12; // Approximate words per line
        this.displayLines = 4; // Number of lines to show at once
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateActiveNavLink();
    }
    
    initializeElements() {
        this.elements = {
            normalTestBtn: document.getElementById('normalTestBtn'),
            timedTestBtn: document.getElementById('timedTestBtn'),
            survivalTestBtn: document.getElementById('survivalTestBtn'),
            newTestBtn: document.getElementById('newTestBtn'),
            testSection: document.getElementById('testSection'),
            resultsSection: document.getElementById('resultsSection'),
            textDisplay: document.getElementById('textDisplay'),
            typingInput: document.getElementById('typingInput'),
            timer: document.getElementById('timer'),
            charCount: document.getElementById('charCount'),
            totalChars: document.getElementById('totalChars'),
            progressFill: document.getElementById('progressFill'),
            liveWpm: document.getElementById('liveWpm'),
            liveAccuracy: document.getElementById('liveAccuracy'),
            
            // Result elements
            resultWpm: document.getElementById('resultWpm'),
            resultAccuracy: document.getElementById('resultAccuracy'),
            resultTime: document.getElementById('resultTime'),
            resultRating: document.getElementById('resultRating'),
            resultMessage: document.getElementById('resultMessage'),
            mistakesSection: document.getElementById('mistakesSection'),
            mistakesContent: document.getElementById('mistakesContent'),
            retryBtn: document.getElementById('retryBtn'),
            viewStatsBtn: document.getElementById('viewStatsBtn')
        };
    }
    
    attachEventListeners() {
        // Game mode cards
        document.querySelectorAll('.mode-card').forEach(card => {
            card.addEventListener('click', () => {
                const mode = card.dataset.mode;
                this.setTestMode(mode);
            });
        });
        
        this.elements.newTestBtn.addEventListener('click', () => this.startNewTest());
        this.elements.typingInput.addEventListener('input', (e) => this.handleTyping(e));
        this.elements.typingInput.addEventListener('keydown', (e) => this.handleKeydown(e));
        this.elements.retryBtn?.addEventListener('click', () => this.startNewTest());
        this.elements.viewStatsBtn?.addEventListener('click', () => this.goToStatistics());
    }
    
    updateActiveNavLink() {
        const currentPath = window.location.pathname;
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            }
        });
    }
    
    setTestMode(mode) {
        this.testMode = mode;
        this.timedOut = false;
        
        // Set time limits based on mode
        switch(mode) {
            case 'timed':
                this.timeRemaining = 60;
                break;
            case 'blitz':
                this.timeRemaining = 30;
                break;
            case 'marathon':
                this.timeRemaining = 300; // 5 minutes
                break;
            case 'survival':
                this.timeRemaining = 999; // Unlimited time, limited by lives
                this.lives = this.maxLives;
                break;
            case 'challenge':
                this.timeRemaining = 90; // 1.5 minutes
                break;
            default:
                this.timeRemaining = 999; // Zen mode - unlimited
        }
        
        // Update UI to show active mode card
        document.querySelectorAll('.mode-card').forEach(card => {
            card.classList.remove('active');
        });
        
        // Find and activate the selected mode card
        const selectedCard = document.querySelector(`[data-mode="${mode}"]`);
        if (selectedCard) {
            selectedCard.classList.add('active');
        }
        
        // Update timer display based on mode
        const modeNames = {
            'timed': 'Speed Rush - 60s',
            'blitz': 'Blitz Mode - 30s',
            'marathon': 'Marathon - 5min',
            'survival': 'Survival - 3 Lives',
            'challenge': 'Challenge - 90s',
            'normal': 'Zen Mode'
        };
        
        if (this.elements.timer) {
            this.elements.timer.textContent = modeNames[mode] || 'Ready!';
        }
        
        // Reset any existing test
        this.elements.testSection.style.display = 'none';
        this.elements.resultsSection.style.display = 'none';
        this.clearTimer();
    }
    
    async startNewTest() {
        try {
            this.elements.newTestBtn.disabled = true;
            this.elements.newTestBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            
            // Reset game state
            this.lastTypedLength = 0;
            this.sessionPoints = 0;
            if (this.testMode === 'survival') {
                this.lives = this.maxLives;
                this.updateHealthBar();
            }
            
            // Add timed parameter if in timed mode
            const url = this.testMode === 'timed' ? '/api/get-text?timed=true' : '/api/get-text';
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.error) {
                throw new Error(data.error);
            }
            
            this.currentText = data.text;
            this.setupTest();
            
        } catch (error) {
            console.error('Error starting test:', error);
            this.showError('Failed to load test. Please try again.');
        } finally {
            this.elements.newTestBtn.disabled = false;
            this.elements.newTestBtn.innerHTML = '<i class="fas fa-refresh"></i> New Test';
        }
    }
    
    setupTest() {
        // Reset state
        this.startTime = null;
        this.testActive = false;
        this.timedOut = false;
        this.timeRemaining = 60;
        this.clearTimer();
        
        // Show test section, hide results
        this.elements.testSection.style.display = 'block';
        this.elements.resultsSection.style.display = 'none';
        
        // Setup progressive text display
        this.setupProgressiveText();
        this.elements.totalChars.textContent = this.currentText.length;
        
        // Reset input
        this.elements.typingInput.value = '';
        this.elements.typingInput.disabled = false;
        this.elements.typingInput.focus();
        
        // Reset progress
        this.updateProgress('');
        this.updateLiveStats('', 0);
        
        // Reset timer display based on mode
        if (this.testMode === 'timed') {
            this.elements.timer.textContent = '60.00s';
            this.elements.timer.style.color = '#667eea';
        } else {
            this.elements.timer.textContent = '0.00s';
            this.elements.timer.style.color = '#4a5568';
        }
    }
    
    async handleKeydown(e) {
        if (!this.testActive && !this.startTime && e.key.length === 1) {
            await this.startTest();
        }
    }
    
    async startTest() {
        try {
            const response = await fetch('/api/start-test', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                this.startTime = Date.now();
                this.testActive = true;
                this.startTimer();
            }
        } catch (error) {
            console.error('Error starting test timer:', error);
        }
    }
    
    handleTyping(e) {
        if (!this.testActive || this.timedOut) return;
        
        const typedText = e.target.value;
        const elapsedTime = (Date.now() - this.startTime) / 1000;
        
        // Check if new character was typed correctly
        if (typedText.length > this.lastTypedLength) {
            const lastChar = typedText[typedText.length - 1];
            const expectedChar = this.currentText[typedText.length - 1];
            const isCorrect = lastChar === expectedChar;
            
            // Update streak and play sound
            this.updateStreak(isCorrect);
            
            // Add points for correct characters
            if (isCorrect) {
                this.addPoints(1);
            }
        }
        
        this.lastTypedLength = typedText.length;
        
        // Update progressive display instead of full text
        this.updateProgressiveDisplay(typedText);
        this.updateProgress(typedText);
        this.updateLiveStats(typedText, elapsedTime);
        
        // Check if test is complete for all modes (except timed modes use timer)
        if (typedText.length >= this.currentText.length) {
            this.finishTest(typedText);
        }
    }
    
    highlightText(originalText, typedText) {
        let html = '';
        let currentIndex = 0;
        
        for (let i = 0; i < originalText.length; i++) {
            const char = originalText[i];
            
            if (i < typedText.length) {
                // Character has been typed
                if (typedText[i] === char) {
                    html += `<span class="correct">${this.escapeHtml(char)}</span>`;
                } else {
                    html += `<span class="incorrect">${this.escapeHtml(char)}</span>`;
                }
            } else if (i === typedText.length) {
                // Current character to type
                html += `<span class="current">${this.escapeHtml(char)}</span>`;
            } else {
                // Not yet typed
                html += this.escapeHtml(char);
            }
        }
        
        return html;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    updateProgress(typedText) {
        let progress;
        if (this.testMode === 'timed') {
            // For timed tests, show progress based on time elapsed
            const timeElapsed = this.startTime ? (Date.now() - this.startTime) / 1000 : 0;
            progress = Math.min((timeElapsed / 60) * 100, 100);
        } else {
            // For normal tests, show progress based on text completion
            progress = Math.min((typedText.length / this.currentText.length) * 100, 100);
        }
        
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.charCount.textContent = typedText.length;
    }
    
    updateLiveStats(typedText, elapsedTime) {
        if (elapsedTime > 0) {
            // Calculate WPM (words = characters / 5)
            const words = typedText.length / 5;
            const minutes = elapsedTime / 60;
            const wpm = Math.round(words / minutes);
            
            // Calculate accuracy
            let correct = 0;
            const minLength = Math.min(typedText.length, this.currentText.length);
            for (let i = 0; i < minLength; i++) {
                if (typedText[i] === this.currentText[i]) {
                    correct++;
                }
            }
            const accuracy = minLength > 0 ? Math.round((correct / minLength) * 100) : 100;
            
            this.elements.liveWpm.textContent = wpm || 0;
            this.elements.liveAccuracy.textContent = `${accuracy}%`;
        }
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            if (this.startTime && this.testActive) {
                const elapsed = (Date.now() - this.startTime) / 1000;
                
                if (this.testMode === 'timed' || this.testMode === 'blitz' || this.testMode === 'marathon' || this.testMode === 'challenge') {
                    // Countdown timer for timed tests
                    let timeLimit = 60; // default
                    if (this.testMode === 'blitz') timeLimit = 30;
                    if (this.testMode === 'marathon') timeLimit = 300;
                    if (this.testMode === 'challenge') timeLimit = 90;
                    
                    this.timeRemaining = Math.max(0, timeLimit - elapsed);
                    this.elements.timer.textContent = `${this.timeRemaining.toFixed(2)}s`;
                    
                    // Change color as time runs out
                    if (this.timeRemaining <= 10) {
                        this.elements.timer.style.color = '#e53e3e';
                    } else if (this.timeRemaining <= 30) {
                        this.elements.timer.style.color = '#f56500';
                    }
                    
                    // Stop test when time runs out
                    if (this.timeRemaining <= 0 && this.testActive) {
                        this.timedOut = true;
                        this.finishTest(this.elements.typingInput.value);
                    }
                } else {
                    // Count up timer for normal tests
                    this.elements.timer.textContent = `${elapsed.toFixed(2)}s`;
                }
            }
        }, 10);
    }
    
    clearTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
    
    async finishTest(typedText) {
        this.testActive = false;
        this.clearTimer();
        this.elements.typingInput.disabled = true;
        
        // Update timer display to show completion
        if (this.elements.timer) {
            const finalTime = this.startTime ? ((Date.now() - this.startTime) / 1000).toFixed(2) : '0.00';
            this.elements.timer.textContent = `✅ Completed in ${finalTime}s`;
        }
        
        try {
            const response = await fetch('/api/submit-test', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    typed_text: typedText,
                    timed_out: this.timedOut
                })
            });
            
            const result = await response.json();
            
            if (result.error) {
                throw new Error(result.error);
            }
            
            this.showResults(result);
            
        } catch (error) {
            console.error('Error submitting test:', error);
            this.showError('Failed to submit test results. Please try again.');
        }
    }
    
    showResults(result) {
        // Hide test section, show results
        this.elements.testSection.style.display = 'none';
        this.elements.resultsSection.style.display = 'block';
        
        // Update result values
        this.elements.resultWpm.textContent = result.wpm;
        this.elements.resultAccuracy.textContent = `${result.accuracy}%`;
        this.elements.resultTime.textContent = `${result.time}s`;
        this.elements.resultRating.textContent = result.rating;
        
        // Update message with test mode info
        const messageSpan = this.elements.resultMessage.querySelector('span');
        if (result.test_mode === 'timed') {
            messageSpan.textContent = `${result.message} You typed ${result.characters_typed} characters in 60 seconds!`;
        } else {
            messageSpan.textContent = result.message;
        }
        
        // Show mistakes analysis
        this.showMistakes(result.mistakes || []);
        
        // Scroll to results
        this.elements.resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    showMistakes(mistakes) {
        if (!mistakes || mistakes.length === 0) {
            this.elements.mistakesContent.innerHTML = `
                <div class="no-mistakes">
                    <i class="fas fa-check-circle"></i>
                    Perfect! No mistakes found!
                </div>
            `;
            return;
        }
        
        let html = '';
        
        // Character mistakes
        const charMistakes = mistakes.filter(m => m.type === 'wrong_char');
        if (charMistakes.length > 0) {
            html += `<div style="margin-bottom: 15px;"><strong>Character Mistakes:</strong></div>`;
            charMistakes.slice(0, 10).forEach(mistake => {
                html += `
                    <div class="mistake-item">
                        Position ${mistake.position}: Expected "${mistake.expected}" but got "${mistake.typed}"
                    </div>
                `;
            });
            if (charMistakes.length > 10) {
                html += `<div style="color: #718096; font-style: italic; margin-top: 10px;">... and ${charMistakes.length - 10} more character mistakes</div>`;
            }
        }
        
        // Length mistakes
        const lengthMistakes = mistakes.filter(m => m.type === 'missing_chars' || m.type === 'extra_chars');
        lengthMistakes.forEach(mistake => {
            html += `
                <div class="mistake-item" style="margin-top: 10px;">
                    ${mistake.message}
                </div>
            `;
        });
        
        this.elements.mistakesContent.innerHTML = html;
    }
    
    goToStatistics() {
        window.location.href = '/statistics';
    }
    
    showError(message) {
        // Simple error display - could be enhanced with a toast notification
        alert(message);
    }
    
    // Player Stats System
    loadPlayerStats() {
        const saved = localStorage.getItem('typeRushStats');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            level: 1,
            xp: 0,
            totalPoints: 0,
            bestStreak: 0,
            gamesPlayed: 0,
            achievements: []
        };
    }
    
    savePlayerStats() {
        localStorage.setItem('typeRushStats', JSON.stringify(this.playerStats));
    }
    
    updateStatsDisplay() {
        const levelElement = document.getElementById('playerLevel');
        const streakElement = document.getElementById('playerStreak');
        const pointsElement = document.getElementById('playerPoints');
        
        if (levelElement) levelElement.textContent = this.playerStats.level;
        if (streakElement) streakElement.textContent = this.currentStreak;
        if (pointsElement) pointsElement.textContent = this.playerStats.totalPoints;
    }
    
    addPoints(points) {
        this.playerStats.totalPoints += points;
        this.sessionPoints += points;
        this.playerStats.xp += points;
        
        // Level up calculation (every 1000 XP)
        const newLevel = Math.floor(this.playerStats.xp / 1000) + 1;
        if (newLevel > this.playerStats.level) {
            this.playerStats.level = newLevel;
            this.playSound('levelUp');
            this.showLevelUpEffect();
        }
        
        this.updateStatsDisplay();
        this.savePlayerStats();
    }
    
    updateStreak(correct) {
        if (correct) {
            this.currentStreak++;
            if (this.currentStreak > this.playerStats.bestStreak) {
                this.playerStats.bestStreak = this.currentStreak;
            }
            this.playSound('type');
        } else {
            this.currentStreak = 0;
            if (this.testMode === 'survival') {
                this.lives--;
                this.updateHealthBar();
                this.playSound('mistake');
                if (this.lives <= 0) {
                    this.endSurvivalMode();
                }
            }
        }
        this.updateStatsDisplay();
    }
    
    // Sound Effects System
    initializeSoundEffects() {
        this.sounds = {
            type: this.createSound(200, 0.05),
            mistake: this.createSound(150, 0.2, 'sawtooth'),
            levelUp: this.createSound([300, 400, 500], 0.5),
            achievement: this.createSound([400, 600, 800], 0.6)
        };
    }
    
    createSound(frequency, duration, type = 'sine') {
        return () => {
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                
                if (Array.isArray(frequency)) {
                    // Play multiple tones for special effects
                    frequency.forEach((freq, index) => {
                        setTimeout(() => {
                            const osc = audioContext.createOscillator();
                            const gain = audioContext.createGain();
                            osc.connect(gain);
                            gain.connect(audioContext.destination);
                            osc.frequency.setValueAtTime(freq, audioContext.currentTime);
                            osc.type = type;
                            gain.gain.setValueAtTime(0.1, audioContext.currentTime);
                            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                            osc.start(audioContext.currentTime);
                            osc.stop(audioContext.currentTime + 0.3);
                        }, index * 150);
                    });
                } else {
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
                    oscillator.type = type;
                    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + duration);
                }
            } catch (e) {
                console.log('Sound disabled');
            }
        };
    }
    
    playSound(soundName) {
        if (this.sounds && this.sounds[soundName]) {
            this.sounds[soundName]();
        }
    }
    
    // Survival Mode Methods
    updateHealthBar() {
        const healthFill = document.getElementById('healthFill');
        const healthPercentage = (this.lives / this.maxLives) * 100;
        
        if (healthFill) {
            healthFill.style.width = healthPercentage + '%';
            if (healthPercentage <= 33) {
                healthFill.style.background = 'linear-gradient(90deg, #ff6b6b 0%, #ee5a24 100%)';
            } else if (healthPercentage <= 66) {
                healthFill.style.background = 'linear-gradient(90deg, #feca57 0%, #ff9ff3 100%)';
            } else {
                healthFill.style.background = 'linear-gradient(90deg, #48dbfb 0%, #0abde3 100%)';
            }
        }
    }
    
    endSurvivalMode() {
        this.timedOut = true;
        this.clearTimer();
        this.calculateAndDisplayResults();
        alert('💀 GAME OVER! You ran out of lives!');
    }
    
    showLevelUpEffect() {
        // Create level up animation
        const levelUpDiv = document.createElement('div');
        levelUpDiv.innerHTML = '🎉 LEVEL UP! 🎉';
        levelUpDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 3rem;
            color: #feca57;
            font-weight: 900;
            z-index: 1000;
            animation: levelUpAnimation 2s ease-out;
            pointer-events: none;
        `;
        
        document.body.appendChild(levelUpDiv);
        setTimeout(() => {
            if (document.body.contains(levelUpDiv)) {
                document.body.removeChild(levelUpDiv);
            }
        }, 2000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TypingSpeedTest();
});

// Utility functions for other pages
window.TypingSpeedUtils = {
    formatDate: (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    getRatingEmoji: (rating) => {
        if (rating.includes('🐢')) return '🐢';
        if (rating.includes('🚶')) return '🚶';
        if (rating.includes('🏃')) return '🏃';
        if (rating.includes('⚡')) return '⚡';
        if (rating.includes('🚀')) return '🚀';
        if (rating.includes('🏆')) return '🏆';
        return '⭐';
    },
    
    getRatingColor: (rating) => {
        if (rating.includes('🐢')) return '#e53e3e';
        if (rating.includes('🚶')) return '#dd6b20';
        if (rating.includes('🏃')) return '#d69e2e';
        if (rating.includes('⚡')) return '#38a169';
        if (rating.includes('🚀')) return '#3182ce';
        if (rating.includes('🏆')) return '#805ad5';
        return '#4a5568';
    }
};