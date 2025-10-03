# 🌐 Typing Speed Test Web Application

A modern, interactive web application for testing and improving your typing speed and accuracy. Built with Flask, HTML5, CSS3, and JavaScript with real-time feedback and comprehensive statistics.

## ✨ Features

### 🏁 **Typing Test**
- **Real-time typing feedback** with character-by-character highlighting
- **Live statistics** showing WPM and accuracy as you type
- **Progress bar** indicating test completion
- **Instant results** with detailed performance metrics
- **Mistake analysis** showing exactly what went wrong

### 📊 **Statistics Dashboard**
- **Interactive charts** showing WPM and accuracy progress over time
- **Comprehensive statistics** including averages, best scores, and trends
- **Recent test history** with detailed breakdown
- **Visual progress tracking** using Chart.js

### 🎯 **Practice Mode**
- **Quick Practice** - Short texts for rapid improvement
- **Custom Text** - Practice with your own content
- **Random Text** - Varied content from our collection
- **Immediate feedback** without saving to history

### 🎨 **Modern UI/UX**
- **Responsive design** that works on all devices
- **Clean, modern interface** with smooth animations
- **Dark/light theme support** with gradient backgrounds
- **Intuitive navigation** between different modes

## 🚀 Quick Start

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Installation

1. **Clone or download the project**
   ```bash
   cd "Typing Speed Cal"
   ```

2. **Install required packages**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
Typing Speed Cal/
├── app.py                 # Flask web application
├── main.py               # Original console app (backend logic)
├── requirements.txt      # Python dependencies
├── typing_test_history.json  # Data storage
│
├── templates/            # HTML templates
│   ├── index.html       # Main typing test page
│   ├── statistics.html  # Statistics dashboard
│   └── practice.html    # Practice mode page
│
└── static/              # Static assets
    ├── css/
    │   └── style.css    # Main stylesheet
    └── js/
        ├── app.js       # Main application logic
        ├── statistics.js # Statistics page logic
        └── practice.js  # Practice mode logic
```

## 🛠️ Technical Stack

### Backend
- **Flask 2.3.3** - Web framework
- **Python 3.x** - Core application logic
- **JSON** - Data persistence

### Frontend
- **HTML5** - Structure and semantics
- **CSS3** - Modern styling with flexbox/grid
- **JavaScript ES6+** - Interactive functionality
- **Chart.js 3.9.1** - Data visualization
- **Font Awesome 6.0** - Icons
- **Google Fonts** - Typography (Inter)

### Libraries & Dependencies
- **matplotlib 3.7.2** - Chart generation (legacy support)
- **numpy 1.24.3** - Statistical calculations

## 🎯 How to Use

### Taking a Test
1. Click **"New Test"** on the homepage
2. Wait for the text to load
3. Start typing when ready (timer starts automatically)
4. View your results when complete

### Viewing Statistics
1. Navigate to the **Statistics** page
2. View your progress charts and recent tests
3. Track improvements over time

### Practice Mode
1. Go to the **Practice** page  
2. Choose your practice type:
   - **Quick Practice** for short sessions
   - **Custom Text** to practice specific content
   - **Random Text** for varied practice
3. Practice without affecting your official statistics

## 📊 Metrics Explained

### WPM (Words Per Minute)
- Calculated as: `(characters typed ÷ 5) ÷ (time in minutes)`
- Standard measurement used by typing tests worldwide
- Higher is better

### Accuracy
- Percentage of correctly typed characters
- Calculated as: `(correct characters ÷ total characters) × 100`
- Penalizes both wrong characters and missing/extra characters

### Performance Ratings
- 🐢 **Needs Practice** - Focus on accuracy first
- 🚶 **Beginner** - Keep practicing (< 20 WPM)
- 🏃 **Average** - Making progress (20-40 WPM)  
- ⚡ **Good** - Well done (40-60 WPM)
- 🚀 **Excellent** - Great skills (60-80 WPM)
- 🏆 **Expert** - Outstanding performance (80+ WPM)

## 🔧 Configuration

### Customizing Text Collection
Edit the `test_texts` list in `main.py` to add your own practice texts:

```python
self.test_texts = [
    "Your custom text here...",
    "Another practice sentence...",
    # Add more texts
]
```

### Changing Port
Modify the port in `app.py`:

```python
app.run(debug=True, host='0.0.0.0', port=8080)  # Change 5000 to 8080
```

## 📱 Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers (responsive design)

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

**Module not found errors:**
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Charts not loading:**
- Check internet connection (Chart.js loads from CDN)
- Ensure JavaScript is enabled in browser

## 🚀 Future Enhancements

- [ ] User accounts and profiles
- [ ] Multiplayer typing races
- [ ] Custom themes and appearance
- [ ] Export statistics to CSV/Excel
- [ ] Typing lessons and tutorials
- [ ] Sound effects and notifications
- [ ] Mobile app version
- [ ] Leaderboards and competitions

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features  
- Submit pull requests
- Improve documentation

---

**Happy Typing! ⌨️✨**

Built with ❤️ using Flask and modern web technologies.