from flask import Flask, render_template, request, jsonify, session
import os
import sys
from datetime import datetime
import uuid

# Add the current directory to Python path to import our existing class
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from main import TypingSpeedTest

app = Flask(__name__)
app.secret_key = 'typing-speed-calculator-secret-key-2025'

# Initialize the typing test instance
typing_test = TypingSpeedTest()

@app.route('/')
def index():
    """Main page - Typing Test Interface"""
    return render_template('index.html')

@app.route('/api/get-text')
def get_text():
    """API endpoint to get a random text for typing test"""
    import random
    
    # Check if this is a timed test request
    is_timed = request.args.get('timed', 'false').lower() == 'true'
    
    if is_timed:
        text = random.choice(typing_test.timed_texts)
        session['test_mode'] = 'timed'
    else:
        text = random.choice(typing_test.test_texts)
        session['test_mode'] = 'normal'
    
    # Store text in session for later comparison
    session['current_text'] = text
    session['start_time'] = None
    
    return jsonify({
        'text': text,
        'length': len(text),
        'mode': session['test_mode']
    })

@app.route('/api/start-test', methods=['POST'])
def start_test():
    """API endpoint to record test start time"""
    session['start_time'] = datetime.now().timestamp()
    return jsonify({'status': 'started'})

@app.route('/api/submit-test', methods=['POST'])
def submit_test():
    """API endpoint to submit typing test results"""
    data = request.get_json()
    typed_text = data.get('typed_text', '')
    end_time = datetime.now().timestamp()
    is_timed_out = data.get('timed_out', False)  # For 60-second timer tests
    
    # Get original text and start time from session
    original_text = session.get('current_text', '')
    start_time = session.get('start_time', end_time)
    test_mode = session.get('test_mode', 'normal')
    
    if not original_text or not start_time:
        return jsonify({'error': 'Invalid test session'}), 400
    
    # Calculate elapsed time
    elapsed_time = end_time - start_time
    
    # For timed tests, ensure we calculate based on exactly 60 seconds
    if test_mode == 'timed' and is_timed_out:
        elapsed_time = 60.0  # Force exactly 60 seconds for accurate WPM calculation
    
    # Calculate metrics using existing methods
    wpm = typing_test.calculate_wpm(typed_text, elapsed_time)
    cpm = typing_test.calculate_cpm(typed_text, elapsed_time)
    
    # For timed tests, calculate accuracy based on what was actually typed
    if test_mode == 'timed':
        # Only compare up to the length of what was typed
        comparison_text = original_text[:len(typed_text)]
        accuracy = typing_test.calculate_accuracy(comparison_text, typed_text)
    else:
        accuracy = typing_test.calculate_accuracy(original_text, typed_text)
    
    rating, message = typing_test.get_performance_rating(wpm, accuracy)
    
    # Create result object
    result = {
        'date': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        'wpm': wpm,
        'cpm': cpm,
        'accuracy': accuracy,
        'time': round(elapsed_time, 2),
        'rating': rating,
        'message': message,
        'original_text': original_text,
        'typed_text': typed_text,
        'test_mode': test_mode,
        'characters_typed': len(typed_text)
    }
    
    # Save to history
    typing_test.history.append(result)
    typing_test.save_history()
    
    # Calculate mistakes for detailed feedback
    if test_mode == 'timed':
        # For timed tests, only analyze mistakes in the portion that was typed
        comparison_text = original_text[:len(typed_text)]
        mistakes = typing_test.get_mistakes_analysis(comparison_text, typed_text)
    else:
        mistakes = typing_test.get_mistakes_analysis(original_text, typed_text)
    
    result['mistakes'] = mistakes
    
    return jsonify(result)

@app.route('/api/statistics')
def get_statistics():
    """API endpoint to get typing statistics"""
    if not typing_test.history:
        return jsonify({
            'total_tests': 0,
            'stats': {},
            'recent_tests': []
        })
    
    import numpy as np
    
    wpms = [test['wpm'] for test in typing_test.history]
    accuracies = [test['accuracy'] for test in typing_test.history]
    
    stats = {
        'total_tests': len(typing_test.history),
        'average_wpm': round(np.mean(wpms), 2),
        'best_wpm': round(max(wpms), 2),
        'lowest_wpm': round(min(wpms), 2),
        'average_accuracy': round(np.mean(accuracies), 2),
        'best_accuracy': round(max(accuracies), 2),
        'wpm_progress': wpms[-10:],  # Last 10 tests for chart
        'accuracy_progress': accuracies[-10:],
        'test_numbers': list(range(max(1, len(wpms) - 9), len(wpms) + 1))
    }
    
    recent_tests = typing_test.history[-10:][::-1]  # Last 10 tests, reversed
    
    return jsonify({
        'stats': stats,
        'recent_tests': recent_tests
    })

@app.route('/statistics')
def statistics_page():
    """Statistics page"""
    return render_template('statistics.html')

@app.route('/practice')
def practice_page():
    """Practice mode page"""
    return render_template('practice.html')

@app.route('/api/custom-text', methods=['POST'])
def set_custom_text():
    """API endpoint for custom text practice"""
    data = request.get_json()
    custom_text = data.get('text', '').strip()
    
    if not custom_text:
        return jsonify({'error': 'Text cannot be empty'}), 400
    
    # Store custom text in session
    session['current_text'] = custom_text
    session['start_time'] = None
    
    return jsonify({
        'text': custom_text,
        'length': len(custom_text)
    })

@app.route('/api/clear-history', methods=['POST'])
def clear_history():
    """API endpoint to clear test history"""
    typing_test.history = []
    typing_test.save_history()
    return jsonify({'status': 'cleared'})

if __name__ == '__main__':
    # Create templates and static directories if they don't exist
    os.makedirs('templates', exist_ok=True)
    os.makedirs('static/css', exist_ok=True)
    os.makedirs('static/js', exist_ok=True)
    
    print("""
    ╔════════════════════════════════════════════════════════╗
    ║                                                        ║
    ║        🌐 TYPING SPEED TEST - WEB APPLICATION 🌐      ║
    ║                                                        ║
    ║     Access your typing test at: http://localhost:5000  ║
    ║                                                        ║
    ╚════════════════════════════════════════════════════════╝
    """)
    
    app.run(debug=True, host='0.0.0.0', port=5000)