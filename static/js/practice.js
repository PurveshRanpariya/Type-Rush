class PracticePage {
    constructor() {
        this.currentMode = null;
        this.currentText = '';
        this.startTime = null;
        this.timer = null;
        this.isPracticing = false;
        
        this.shortTexts = [
            "The quick brown fox jumps over the lazy dog.",
            "Pack my box with five dozen liquor jugs.", 
            "How vexingly quick daft zebras jump!",
            "The five boxing wizards jump quickly.",
            "Sphinx of black quartz, judge my vow.",
            "Waltz, bad nymph, for quick jigs vex.",
            "Glib jocks quiz nymph to vex dwarf.",
            "My faxed joke won a pager in the cable TV quiz show."
        ];
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateActiveNavLink();
    }
    
    initializeElements() {
        this.elements = {
            // Mode selection
            practiceModes: document.getElementById('practiceModes'),
            modeCards: document.querySelectorAll('.mode-card'),
            
            // Custom text section
            customTextSection: document.getElementById('customTextSection'),
            customTextArea: document.getElementById('customTextArea'),
            customCharCount: document.getElementById('customCharCount'),
            startCustomTest: document.getElementById('startCustomTest'),
            backToModes: document.getElementById('backToModes'),
            
            // Practice test section
            practiceTestSection: document.getElementById('practiceTestSection'),
            practiceTextDisplay: document.getElementById('practiceTextDisplay'),
            practiceTypingInput: document.getElementById('practiceTypingInput'),
            practiceTimer: document.getElementById('practiceTimer'),
            practiceCharCount: document.getElementById('practiceCharCount'),
            practiceTotalChars: document.getElementById('practiceTotalChars'),
            practiceProgressFill: document.getElementById('practiceProgressFill'),
            practiceLiveWpm: document.getElementById('practiceLiveWpm'),
            practiceLiveAccuracy: document.getElementById('practiceLiveAccuracy'),
            stopPractice: document.getElementById('stopPractice'),
            newPracticeTest: document.getElementById('newPracticeTest'),
            
            // Results section
            practiceResultsSection: document.getElementById('practiceResultsSection'),
            practiceResultWpm: document.getElementById('practiceResultWpm'),
            practiceResultAccuracy: document.getElementById('practiceResultAccuracy'),
            practiceResultTime: document.getElementById('practiceResultTime'),
            anotherPractice: document.getElementById('anotherPractice')
        };
    }
    
    attachEventListeners() {
        // Mode selection
        this.elements.modeCards.forEach(card => {
            card.addEventListener('click', () => this.selectMode(card.dataset.mode));
        });
        
        // Custom text
        this.elements.customTextArea?.addEventListener('input', (e) => this.updateCustomTextCount(e));
        this.elements.startCustomTest?.addEventListener('click', () => this.startCustomPractice());
        this.elements.backToModes?.addEventListener('click', () => this.backToModeSelection());
        
        // Practice controls
        this.elements.practiceTypingInput?.addEventListener('input', (e) => this.handlePracticeTyping(e));
        this.elements.practiceTypingInput?.addEventListener('keydown', (e) => this.handlePracticeKeydown(e));
        this.elements.stopPractice?.addEventListener('click', () => this.stopPracticeSession());
        this.elements.newPracticeTest?.addEventListener('click', () => this.startNewPracticeTest());
        this.elements.anotherPractice?.addEventListener('click', () => this.backToModeSelection());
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
    
    selectMode(mode) {
        this.currentMode = mode;
        
        if (mode === 'custom') {
            this.showCustomTextSection();
        } else {
            this.startPracticeWithMode(mode);
        }
    }
    
    showCustomTextSection() {
        this.elements.practiceModes.style.display = 'none';
        this.elements.customTextSection.style.display = 'block';
        this.elements.customTextArea.focus();
    }
    
    updateCustomTextCount(e) {
        const text = e.target.value;
        const charCount = text.length;
        this.elements.customCharCount.textContent = charCount;
        
        // Enable start button if text is long enough
        const minLength = 20;
        this.elements.startCustomTest.disabled = charCount < minLength;
        
        if (charCount < minLength) {
            this.elements.startCustomTest.innerHTML = `<i class="fas fa-play"></i> Need ${minLength - charCount} more characters`;
        } else {
            this.elements.startCustomTest.innerHTML = '<i class="fas fa-play"></i> Start Practice';
        }
    }
    
    startCustomPractice() {
        const customText = this.elements.customTextArea.value.trim();
        if (customText.length >= 20) {
            this.startPracticeWithText(customText);
        }
    }
    
    async startPracticeWithMode(mode) {
        let text;
        
        if (mode === 'quick') {
            text = this.shortTexts[Math.floor(Math.random() * this.shortTexts.length)];
        } else if (mode === 'random') {
            // Get a random text from the server
            try {
                const response = await fetch('/api/get-text');
                const data = await response.json();
                text = data.text;
            } catch (error) {
                console.error('Error getting text:', error);
                text = this.shortTexts[0]; // Fallback
            }
        }
        
        this.startPracticeWithText(text);
    }
    
    startPracticeWithText(text) {
        this.currentText = text;
        
        // Hide other sections, show practice
        this.elements.practiceModes.style.display = 'none';
        this.elements.customTextSection.style.display = 'none';
        this.elements.practiceTestSection.style.display = 'block';
        this.elements.practiceResultsSection.style.display = 'none';
        
        this.setupPracticeTest();
    }
    
    setupPracticeTest() {
        // Reset state
        this.startTime = null;
        this.isPracticing = false;
        this.clearPracticeTimer();
        
        // Setup display
        this.elements.practiceTextDisplay.innerHTML = this.highlightText(this.currentText, '');
        this.elements.practiceTotalChars.textContent = this.currentText.length;
        
        // Reset input
        this.elements.practiceTypingInput.value = '';
        this.elements.practiceTypingInput.disabled = false;
        this.elements.practiceTypingInput.focus();
        
        // Reset progress
        this.updatePracticeProgress('');
        this.updatePracticeLiveStats('', 0);
        
        // Reset timer
        this.elements.practiceTimer.textContent = '0.00s';
    }
    
    handlePracticeKeydown(e) {
        if (!this.isPracticing && !this.startTime && e.key.length === 1) {
            this.startPracticeTimer();
        }
    }
    
    startPracticeTimer() {
        this.startTime = Date.now();
        this.isPracticing = true;
        
        this.timer = setInterval(() => {
            if (this.startTime) {
                const elapsed = (Date.now() - this.startTime) / 1000;
                this.elements.practiceTimer.textContent = `${elapsed.toFixed(2)}s`;
            }
        }, 10);
    }
    
    handlePracticeTyping(e) {
        if (!this.isPracticing) return;
        
        const typedText = e.target.value;
        const elapsedTime = (Date.now() - this.startTime) / 1000;
        
        // Update display
        this.elements.practiceTextDisplay.innerHTML = this.highlightText(this.currentText, typedText);
        this.updatePracticeProgress(typedText);
        this.updatePracticeLiveStats(typedText, elapsedTime);
        
        // Check if practice is complete
        if (typedText.length >= this.currentText.length) {
            this.finishPracticeSession(typedText);
        }
    }
    
    highlightText(originalText, typedText) {
        let html = '';
        
        for (let i = 0; i < originalText.length; i++) {
            const char = originalText[i];
            
            if (i < typedText.length) {
                if (typedText[i] === char) {
                    html += `<span class="correct">${this.escapeHtml(char)}</span>`;
                } else {
                    html += `<span class="incorrect">${this.escapeHtml(char)}</span>`;
                }
            } else if (i === typedText.length) {
                html += `<span class="current">${this.escapeHtml(char)}</span>`;
            } else {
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
    
    updatePracticeProgress(typedText) {
        const progress = Math.min((typedText.length / this.currentText.length) * 100, 100);
        this.elements.practiceProgressFill.style.width = `${progress}%`;
        this.elements.practiceCharCount.textContent = typedText.length;
    }
    
    updatePracticeLiveStats(typedText, elapsedTime) {
        if (elapsedTime > 0) {
            // Calculate WPM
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
            
            this.elements.practiceLiveWpm.textContent = wpm || 0;
            this.elements.practiceLiveAccuracy.textContent = `${accuracy}%`;
        }
    }
    
    finishPracticeSession(typedText) {
        this.isPracticing = false;
        this.clearPracticeTimer();
        this.elements.practiceTypingInput.disabled = true;
        
        const elapsedTime = (Date.now() - this.startTime) / 1000;
        
        // Calculate final results
        const words = typedText.length / 5;
        const minutes = elapsedTime / 60;
        const wpm = Math.round(words / minutes);
        
        let correct = 0;
        const minLength = Math.min(typedText.length, this.currentText.length);
        for (let i = 0; i < minLength; i++) {
            if (typedText[i] === this.currentText[i]) {
                correct++;
            }
        }
        const maxLength = Math.max(typedText.length, this.currentText.length);
        const accuracy = Math.round((correct / maxLength) * 100);
        
        this.showPracticeResults({
            wpm: wpm,
            accuracy: accuracy,
            time: elapsedTime.toFixed(2)
        });
    }
    
    showPracticeResults(results) {
        // Hide practice, show results
        this.elements.practiceTestSection.style.display = 'none';
        this.elements.practiceResultsSection.style.display = 'block';
        
        // Update results
        this.elements.practiceResultWpm.textContent = results.wpm;
        this.elements.practiceResultAccuracy.textContent = `${results.accuracy}%`;
        this.elements.practiceResultTime.textContent = `${results.time}s`;
        
        // Scroll to results
        this.elements.practiceResultsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    stopPracticeSession() {
        this.isPracticing = false;
        this.clearPracticeTimer();
        this.backToModeSelection();
    }
    
    startNewPracticeTest() {
        if (this.currentMode === 'custom') {
            this.setupPracticeTest(); // Restart with same custom text
        } else {
            this.startPracticeWithMode(this.currentMode); // Get new text
        }
    }
    
    backToModeSelection() {
        // Hide all sections except mode selection
        this.elements.practiceTestSection.style.display = 'none';
        this.elements.customTextSection.style.display = 'none';
        this.elements.practiceResultsSection.style.display = 'none';
        this.elements.practiceModes.style.display = 'block';
        
        // Reset state
        this.currentMode = null;
        this.currentText = '';
        this.isPracticing = false;
        this.clearPracticeTimer();
        
        // Clear custom text
        if (this.elements.customTextArea) {
            this.elements.customTextArea.value = '';
            this.elements.customCharCount.textContent = '0';
            this.elements.startCustomTest.disabled = true;
            this.elements.startCustomTest.innerHTML = '<i class="fas fa-play"></i> Start Practice';
        }
    }
    
    clearPracticeTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
}

// Initialize practice page
document.addEventListener('DOMContentLoaded', () => {
    new PracticePage();
});