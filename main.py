import time
import random
import json
import os
from datetime import datetime
import matplotlib.pyplot as plt
import numpy as np

class TypingSpeedTest:
    def __init__(self):
        """Initialize the Typing Speed Test application"""
        self.test_texts = [
            "The quick brown fox jumps over the lazy dog near the riverbank.",
            "Python is a powerful programming language used for web development and data science.",
            "Practice makes perfect when learning to type faster and more accurately.",
            "Technology has revolutionized the way we communicate and work in modern society.",
            "Artificial intelligence and machine learning are transforming various industries worldwide.",
            "Reading books expands your knowledge and improves your vocabulary significantly.",
            "Regular exercise and a balanced diet are essential for maintaining good health.",
            "The internet has connected billions of people across the globe in unprecedented ways.",
            "Learning new skills requires dedication, patience, and consistent practice over time.",
            "Music has the power to evoke emotions and create lasting memories for people.",
            "Climate change is one of the most pressing challenges facing humanity today.",
            "Collaboration and teamwork are crucial for achieving success in any organization.",
            "Creative thinking and problem-solving skills are highly valued in the workplace.",
            "Travel broadens your perspective and exposes you to different cultures and traditions.",
            "Time management is a critical skill for balancing work and personal life effectively."
        ]
        
        # Longer texts for 60-second timed tests - structured for comfortable typing
        self.timed_texts = [
            "In the heart of a bustling metropolitan city, skyscrapers reach toward the clouds while millions navigate their daily lives. Streets pulse with energy as commuters hurry to destinations, their footsteps creating rhythmic symphonies through urban canyons. Coffee shops on every corner serve as temporary refuges where people connect with friends or conduct business meetings. Digital screens illuminate the night sky, displaying advertisements that compete for attention in this modern landscape. Public transportation systems weave through the city like arteries, carrying diverse populations between neighborhoods and business districts. Parks and green spaces provide essential breathing room, offering respite from concrete and steel. Street vendors add vibrancy with colorful displays of food and merchandise, contributing to rich urban culture. Museums, theaters, and galleries serve as cultural anchors, preserving history while fostering creativity. Emergency services, night shift workers, and establishments maintain the pulse of life around the clock. Technology connects people across vast distances instantly.",
            
            "The natural world operates through intricate systems of balance and interdependence evolved over millions of years. Forest ecosystems demonstrate remarkable complexity where towering trees create canopies that filter sunlight. The forest floor becomes a recycling center where fallen leaves decompose and return nutrients to soil. Rivers and streams serve as lifelines, carrying fresh water from mountain sources to valleys and plains. Seasonal changes trigger miraculous transformations as animals migrate vast distances following ancient genetic routes. Flowering plants time their blooms to coincide with pollinator activity, creating beneficial partnerships. Predator and prey relationships maintain population balances preventing single species from overwhelming ecosystems. Weather patterns distribute moisture and temperature variations allowing different habitats to flourish optimally. Ocean currents regulate global climate by moving water masses around the planet in predictable cycles. Mountain ranges influence precipitation patterns and create microclimates supporting unique communities. Conservation efforts remain crucial for maintaining biodiversity and ecological stability for future generations worldwide.",
            
            "Human communication has transformed dramatically throughout history, beginning with primitive sounds and gestures used by early ancestors. Cave paintings represent humanity's first attempts at permanent information storage for future generations. Spoken language development allowed communities to share complex ideas and coordinate sophisticated activities like agriculture. Written alphabets revolutionized civilization by preserving laws, literature, and scientific discoveries across time and boundaries. The printing press democratized information by making books affordable and accessible to broader populations. Telegraph systems compressed time and distance, allowing messages to travel faster than physical messengers. Radio broadcasts brought news and entertainment directly into homes, creating shared cultural experiences. Television added visual elements that enhanced storytelling and fundamentally changed media consumption. The internet connected billions of devices in a global network enabling instant communication and collaboration. Social media platforms created new forms of human interaction while raising questions about privacy and authenticity. Modern technology continues to reshape how we connect, share information, and understand our world daily.",
            "Scientific discoveries throughout history have continuously reshaped our understanding of the universe and our place within it. Ancient astronomers mapped star patterns and predicted celestial events using careful observation and mathematical calculations. The microscope invention revealed entire worlds of microorganisms previously invisible to human perception, revolutionizing medicine and biology. Isaac Newton's laws of motion provided mathematical frameworks explaining planetary orbits and mechanical systems for centuries. Charles Darwin's evolution theory fundamentally altered how we understand diversity and relationships among living species. Electromagnetic radiation discovery led to technologies like radio, television, and medical imaging essential to modern life. Marie Curie's radioactivity research opened pathways to nuclear energy and medical treatments. Einstein's relativity theories revealed relationships between space, time, matter, and energy, enabling GPS and nuclear technologies. DNA structure identification unlocked genetic secrets enabling modern biotechnology and personalized medicine. Quantum mechanics revealed strange behavior of matter at atomic scales, promising revolutionary advances in computing and materials science."
        ]
        self.history_file = "typing_test_history.json"
        self.load_history()
    
    def load_history(self):
        """Load previous test results from file"""
        if os.path.exists(self.history_file):
            try:
                with open(self.history_file, 'r') as f:
                    self.history = json.load(f)
            except:
                self.history = []
        else:
            self.history = []
    
    def save_history(self):
        """Save test results to file"""
        try:
            with open(self.history_file, 'w') as f:
                json.dump(self.history, f, indent=4)
        except:
            pass
    
    def calculate_wpm(self, text, elapsed_time):
        """Calculate Words Per Minute (WPM)"""
        # Standard: 5 characters = 1 word
        words = len(text) / 5
        minutes = elapsed_time / 60
        wpm = words / minutes if minutes > 0 else 0
        return round(wpm, 2)
    
    def calculate_accuracy(self, original, typed):
        """Calculate typing accuracy percentage"""
        if len(typed) == 0:
            return 0.0
        
        correct_chars = 0
        min_length = min(len(original), len(typed))
        
        for i in range(min_length):
            if original[i] == typed[i]:
                correct_chars += 1
        
        # Penalize for extra or missing characters
        total_chars = max(len(original), len(typed))
        accuracy = (correct_chars / total_chars) * 100
        return round(accuracy, 2)
    
    def calculate_cpm(self, text, elapsed_time):
        """Calculate Characters Per Minute (CPM)"""
        minutes = elapsed_time / 60
        cpm = len(text) / minutes if minutes > 0 else 0
        return round(cpm, 2)
    
    def get_performance_rating(self, wpm, accuracy):
        """Get performance rating based on WPM and accuracy"""
        if accuracy < 80:
            return "🐢 Needs Practice", "Focus on accuracy first!"
        elif wpm < 20:
            return "🚶 Beginner", "Keep practicing!"
        elif wpm < 40:
            return "🏃 Average", "You're making progress!"
        elif wpm < 60:
            return "⚡ Good", "Well done!"
        elif wpm < 80:
            return "🚀 Excellent", "Great typing skills!"
        else:
            return "🏆 Expert", "Outstanding performance!"
    
    def run_test(self, difficulty='medium'):
        """Run a single typing test"""
        print("\n" + "="*60)
        print("⌨️  TYPING SPEED TEST")
        print("="*60)
        
        # Select random text
        test_text = random.choice(self.test_texts)
        
        print("\n📝 Type the following text EXACTLY as shown:\n")
        print(f"   {test_text}\n")
        print("-"*60)
        
        input("⏸️  Press ENTER when you're ready to start...")
        print("\n🏁 GO! Start typing now!\n")
        
        # Start timer
        start_time = time.time()
        
        # Get user input
        user_input = input("➤  ")
        
        # End timer
        end_time = time.time()
        elapsed_time = end_time - start_time
        
        # Calculate metrics
        wpm = self.calculate_wpm(user_input, elapsed_time)
        cpm = self.calculate_cpm(user_input, elapsed_time)
        accuracy = self.calculate_accuracy(test_text, user_input)
        rating, message = self.get_performance_rating(wpm, accuracy)
        
        # Display results
        print("\n" + "="*60)
        print("📊 TEST RESULTS")
        print("="*60)
        print(f"⏱️  Time Taken:        {elapsed_time:.2f} seconds")
        print(f"⚡ Words Per Minute:  {wpm} WPM")
        print(f"📝 Characters/Minute: {cpm} CPM")
        print(f"🎯 Accuracy:          {accuracy}%")
        print(f"🏅 Rating:            {rating}")
        print(f"💡 Feedback:          {message}")
        print("="*60)
        
        # Show mistakes
        self.show_mistakes(test_text, user_input)
        
        # Save to history
        result = {
            'date': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            'wpm': wpm,
            'cpm': cpm,
            'accuracy': accuracy,
            'time': round(elapsed_time, 2),
            'rating': rating
        }
        self.history.append(result)
        self.save_history()
        
        return result
    
    def show_mistakes(self, original, typed):
        """Show detailed mistakes comparison"""
        if len(typed) == 0:
            print("\n⚠️  No text was typed!")
            return
        
        print("\n🔍 DETAILED COMPARISON:")
        print("-"*60)
        
        mistakes = []
        min_length = min(len(original), len(typed))
        
        for i in range(min_length):
            if original[i] != typed[i]:
                mistakes.append({
                    'position': i + 1,
                    'expected': original[i],
                    'typed': typed[i]
                })
        
        # Check for length differences
        if len(original) > len(typed):
            print(f"❌ Missing {len(original) - len(typed)} characters at the end")
        elif len(typed) > len(original):
            print(f"❌ Extra {len(typed) - len(original)} characters typed")
        
        # Show individual mistakes
        if mistakes:
            print(f"\n❌ Found {len(mistakes)} character mistake(s):\n")
            for mistake in mistakes[:10]:  # Show first 10 mistakes
                print(f"   Position {mistake['position']}: "
                      f"Expected '{mistake['expected']}' but got '{mistake['typed']}'")
            if len(mistakes) > 10:
                print(f"   ... and {len(mistakes) - 10} more mistakes")
        else:
            if len(original) == len(typed):
                print("✅ Perfect! No mistakes found!")
        
        print("-"*60)
    
    def get_mistakes_analysis(self, original, typed):
        """Get detailed mistakes analysis for web API"""
        mistakes = []
        min_length = min(len(original), len(typed))
        
        # Character-level mistakes
        for i in range(min_length):
            if original[i] != typed[i]:
                mistakes.append({
                    'position': i + 1,
                    'expected': original[i],
                    'typed': typed[i],
                    'type': 'wrong_char'
                })
        
        # Length differences
        if len(original) > len(typed):
            mistakes.append({
                'type': 'missing_chars',
                'count': len(original) - len(typed),
                'message': f"Missing {len(original) - len(typed)} characters at the end"
            })
        elif len(typed) > len(original):
            mistakes.append({
                'type': 'extra_chars', 
                'count': len(typed) - len(original),
                'message': f"Extra {len(typed) - len(original)} characters typed"
            })
        
        return mistakes
    
    def show_statistics(self):
        """Display statistics from test history"""
        if not self.history:
            print("\n📊 No test history available yet. Take a test first!")
            return
        
        print("\n" + "="*60)
        print("📈 TYPING SPEED STATISTICS")
        print("="*60)
        
        wpms = [test['wpm'] for test in self.history]
        accuracies = [test['accuracy'] for test in self.history]
        
        print(f"\n📊 Total Tests Taken:     {len(self.history)}")
        print(f"⚡ Average WPM:           {np.mean(wpms):.2f}")
        print(f"🏆 Best WPM:             {max(wpms):.2f}")
        print(f"📉 Lowest WPM:           {min(wpms):.2f}")
        print(f"🎯 Average Accuracy:     {np.mean(accuracies):.2f}%")
        print(f"✨ Best Accuracy:        {max(accuracies):.2f}%")
        
        print("\n📋 Recent 5 Tests:")
        print("-"*60)
        for i, test in enumerate(self.history[-5:][::-1], 1):
            print(f"{i}. {test['date']} | WPM: {test['wpm']} | "
                  f"Accuracy: {test['accuracy']}% | {test['rating']}")
        
        print("="*60)
    
    def visualize_progress(self):
        """Create visualization of typing progress"""
        if len(self.history) < 2:
            print("\n📊 Need at least 2 tests to visualize progress!")
            return
        
        # Prepare data
        tests = list(range(1, len(self.history) + 1))
        wpms = [test['wpm'] for test in self.history]
        accuracies = [test['accuracy'] for test in self.history]
        
        # Create subplots
        fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(12, 10))
        
        # WPM Progress
        ax1.plot(tests, wpms, marker='o', linewidth=2, markersize=8, 
                color='#3498db', label='WPM')
        ax1.axhline(y=np.mean(wpms), color='r', linestyle='--', 
                   label=f'Average: {np.mean(wpms):.1f}')
        ax1.fill_between(tests, wpms, alpha=0.3, color='#3498db')
        ax1.set_xlabel('Test Number', fontsize=12, fontweight='bold')
        ax1.set_ylabel('Words Per Minute (WPM)', fontsize=12, fontweight='bold')
        ax1.set_title('📈 Typing Speed Progress (WPM)', fontsize=14, fontweight='bold')
        ax1.legend()
        ax1.grid(True, alpha=0.3)
        
        # Accuracy Progress
        ax2.plot(tests, accuracies, marker='s', linewidth=2, markersize=8,
                color='#2ecc71', label='Accuracy')
        ax2.axhline(y=np.mean(accuracies), color='r', linestyle='--',
                   label=f'Average: {np.mean(accuracies):.1f}%')
        ax2.fill_between(tests, accuracies, alpha=0.3, color='#2ecc71')
        ax2.set_xlabel('Test Number', fontsize=12, fontweight='bold')
        ax2.set_ylabel('Accuracy (%)', fontsize=12, fontweight='bold')
        ax2.set_title('🎯 Typing Accuracy Progress', fontsize=14, fontweight='bold')
        ax2.legend()
        ax2.grid(True, alpha=0.3)
        ax2.set_ylim([0, 105])
        
        plt.tight_layout()
        
        # Save plot
        plt.savefig('typing_progress.png', dpi=300, bbox_inches='tight')
        print("\n✅ Progress chart saved as 'typing_progress.png'")
        
        plt.show()
    
    def practice_mode(self):
        """Practice mode with custom texts"""
        print("\n" + "="*60)
        print("🎯 PRACTICE MODE")
        print("="*60)
        print("\n1. Quick practice (random short text)")
        print("2. Custom text practice")
        print("3. Back to main menu")
        
        choice = input("\n➤ Select option: ")
        
        if choice == '1':
            short_texts = [
                "The quick brown fox jumps over the lazy dog.",
                "Pack my box with five dozen liquor jugs.",
                "How vexingly quick daft zebras jump!",
                "The five boxing wizards jump quickly.",
                "Sphinx of black quartz, judge my vow."
            ]
            original_texts = self.test_texts
            self.test_texts = short_texts
            self.run_test()
            self.test_texts = original_texts
        elif choice == '2':
            print("\n📝 Enter your custom text (or press ENTER for random):")
            custom = input("➤ ")
            if custom.strip():
                original_texts = self.test_texts
                self.test_texts = [custom]
                self.run_test()
                self.test_texts = original_texts
            else:
                self.run_test()
    
    def clear_history(self):
        """Clear test history"""
        confirm = input("\n⚠️  Are you sure you want to clear all history? (yes/no): ")
        if confirm.lower() == 'yes':
            self.history = []
            self.save_history()
            if os.path.exists('typing_progress.png'):
                os.remove('typing_progress.png')
            print("✅ History cleared successfully!")
        else:
            print("❌ Operation cancelled.")
    
    def main_menu(self):
        """Main menu interface"""
        while True:
            print("\n" + "="*60)
            print("⌨️  TYPING SPEED TEST - MAIN MENU")
            print("="*60)
            print("\n1. 🏁 Start Typing Test")
            print("2. 📊 View Statistics")
            print("3. 📈 Visualize Progress")
            print("4. 🎯 Practice Mode")
            print("5. 🗑️  Clear History")
            print("6. 🚪 Exit")
            
            choice = input("\n➤ Select an option (1-6): ")
            
            if choice == '1':
                self.run_test()
                
                # Ask if user wants to continue
                cont = input("\n🔄 Take another test? (yes/no): ")
                if cont.lower() != 'yes':
                    continue
                    
            elif choice == '2':
                self.show_statistics()
                input("\n⏸️  Press ENTER to continue...")
                
            elif choice == '3':
                self.visualize_progress()
                
            elif choice == '4':
                self.practice_mode()
                
            elif choice == '5':
                self.clear_history()
                input("\n⏸️  Press ENTER to continue...")
                
            elif choice == '6':
                print("\n👋 Thank you for using Typing Speed Test!")
                print("💡 Keep practicing to improve your typing skills!\n")
                break
                
            else:
                print("\n❌ Invalid option! Please select 1-6.")


# Run the application
if __name__ == "__main__":
    print("""
    ╔════════════════════════════════════════════════════════╗
    ║                                                        ║
    ║        ⌨️  TYPING SPEED TEST CALCULATOR ⌨️            ║
    ║                                                        ║
    ║     Test your typing speed and track progress!        ║
    ║                                                        ║
    ╚════════════════════════════════════════════════════════╝
    """)
    
    app = TypingSpeedTest()
    
    try:
        app.main_menu()
    except KeyboardInterrupt:
        print("\n\n👋 Exiting... Goodbye!")
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        print("Please restart the application.")