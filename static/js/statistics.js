class StatisticsPage {
    constructor() {
        this.charts = {};
        this.initializeElements();
        this.loadStatistics();
        this.attachEventListeners();
    }
    
    initializeElements() {
        this.elements = {
            loadingStats: document.getElementById('loadingStats'),
            noDataSection: document.getElementById('noDataSection'),
            statsContent: document.getElementById('statsContent'),
            
            // Overview stats
            totalTests: document.getElementById('totalTests'),
            avgWpm: document.getElementById('avgWpm'),
            bestWpm: document.getElementById('bestWpm'),
            avgAccuracy: document.getElementById('avgAccuracy'),
            
            // Charts
            wpmChart: document.getElementById('wpmChart'),
            accuracyChart: document.getElementById('accuracyChart'),
            
            // Recent tests
            recentTestsBody: document.getElementById('recentTestsBody'),
            
            // Actions
            clearHistoryBtn: document.getElementById('clearHistoryBtn')
        };
    }
    
    attachEventListeners() {
        this.elements.clearHistoryBtn?.addEventListener('click', () => this.clearHistory());
    }
    
    async loadStatistics() {
        try {
            const response = await fetch('/api/statistics');
            const data = await response.json();
            
            if (data.stats.total_tests === 0) {
                this.showNoData();
            } else {
                this.showStatistics(data);
            }
            
        } catch (error) {
            console.error('Error loading statistics:', error);
            this.showError('Failed to load statistics. Please try again.');
        } finally {
            this.elements.loadingStats.style.display = 'none';
        }
    }
    
    showNoData() {
        this.elements.noDataSection.style.display = 'block';
        this.elements.statsContent.style.display = 'none';
    }
    
    showStatistics(data) {
        this.elements.noDataSection.style.display = 'none';
        this.elements.statsContent.style.display = 'block';
        
        // Update overview stats
        const stats = data.stats;
        this.elements.totalTests.textContent = stats.total_tests;
        this.elements.avgWpm.textContent = stats.average_wpm;
        this.elements.bestWpm.textContent = stats.best_wpm;
        this.elements.avgAccuracy.textContent = `${stats.average_accuracy}%`;
        
        // Create charts
        this.createWpmChart(stats);
        this.createAccuracyChart(stats);
        
        // Show recent tests
        this.showRecentTests(data.recent_tests);
    }
    
    createWpmChart(stats) {
        const ctx = this.elements.wpmChart.getContext('2d');
        
        // Destroy existing chart if it exists
        if (this.charts.wpm) {
            this.charts.wpm.destroy();
        }
        
        this.charts.wpm = new Chart(ctx, {
            type: 'line',
            data: {
                labels: stats.test_numbers,
                datasets: [{
                    label: 'WPM',
                    data: stats.wpm_progress,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }, {
                    label: 'Average',
                    data: Array(stats.test_numbers.length).fill(stats.average_wpm),
                    borderColor: '#e53e3e',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    pointHoverRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: '#667eea',
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Test Number',
                            font: {
                                weight: 'bold'
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Words Per Minute',
                            font: {
                                weight: 'bold'
                            }
                        },
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                },
                elements: {
                    point: {
                        hoverBackgroundColor: '#667eea'
                    }
                }
            }
        });
    }
    
    createAccuracyChart(stats) {
        const ctx = this.elements.accuracyChart.getContext('2d');
        
        // Destroy existing chart if it exists
        if (this.charts.accuracy) {
            this.charts.accuracy.destroy();
        }
        
        this.charts.accuracy = new Chart(ctx, {
            type: 'line',
            data: {
                labels: stats.test_numbers,
                datasets: [{
                    label: 'Accuracy (%)',
                    data: stats.accuracy_progress,
                    borderColor: '#38a169',
                    backgroundColor: 'rgba(56, 161, 105, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#38a169',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }, {
                    label: 'Average',
                    data: Array(stats.test_numbers.length).fill(stats.average_accuracy),
                    borderColor: '#e53e3e',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    pointHoverRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: '#38a169',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                return `${context.dataset.label}: ${context.parsed.y}%`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Test Number',
                            font: {
                                weight: 'bold'
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Accuracy (%)',
                            font: {
                                weight: 'bold'
                            }
                        },
                        min: 0,
                        max: 100,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    showRecentTests(tests) {
        if (!tests || tests.length === 0) {
            this.elements.recentTestsBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: #718096; padding: 40px;">
                        No tests found
                    </td>
                </tr>
            `;
            return;
        }
        
        const html = tests.map(test => {
            const rating = test.rating || '';
            const emoji = TypingSpeedUtils.getRatingEmoji(rating);
            const color = TypingSpeedUtils.getRatingColor(rating);
            const formattedDate = TypingSpeedUtils.formatDate(test.date);
            
            return `
                <tr>
                    <td>${formattedDate}</td>
                    <td><strong>${test.wpm}</strong></td>
                    <td><strong>${test.accuracy}%</strong></td>
                    <td>${test.time}s</td>
                    <td>
                        <span class="rating-badge" style="background: ${color}20; color: ${color};">
                            ${emoji} ${rating.replace(/[🐢🚶🏃⚡🚀🏆]/g, '').trim()}
                        </span>
                    </td>
                </tr>
            `;
        }).join('');
        
        this.elements.recentTestsBody.innerHTML = html;
    }
    
    async clearHistory() {
        if (!confirm('Are you sure you want to clear all your typing test history? This action cannot be undone.')) {
            return;
        }
        
        try {
            const response = await fetch('/api/clear-history', {
                method: 'POST'
            });
            
            if (response.ok) {
                // Reload the page to show empty state
                window.location.reload();
            } else {
                throw new Error('Failed to clear history');
            }
            
        } catch (error) {
            console.error('Error clearing history:', error);
            alert('Failed to clear history. Please try again.');
        }
    }
    
    showError(message) {
        this.elements.loadingStats.innerHTML = `
            <div style="color: #e53e3e; text-align: center;">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${message}</p>
            </div>
        `;
    }
}

// Initialize statistics page
document.addEventListener('DOMContentLoaded', () => {
    new StatisticsPage();
});