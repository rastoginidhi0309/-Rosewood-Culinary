from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

questions = [
    {"id": 1, "text": "What is the capital of India?", "options": ["Mumbai", "Delhi", "Kolkata", "Chennai"], "answer": "Delhi"},
    {"id": 2, "text": "2 + 2 = ?", "options": ["3", "4", "5", "6"], "answer": "4"},
    {"id": 3, "text": "Who wrote Ramayana?", "options": ["Valmiki", "Tulsidas", "Kabir", "Kalidas"], "answer": "Valmiki"},
    {"id": 4, "text": "Which planet is known as Red Planet?", "options": ["Earth", "Mars", "Jupiter", "Saturn"], "answer": "Mars"},
    {"id": 5, "text": "What is H2O?", "options": ["Oxygen", "Hydrogen", "Water", "Carbon"], "answer": "Water"},
]

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/start_exam')
def start_exam():
    return render_template('exam.html', questions=questions)

@app.route('/submit_exam', methods=['POST'])
def submit_exam():
    score = 0
    for q in questions:
        selected = request.form.get(f'question_{q["id"]}')
        if selected == q['answer']:
            score += 1
    return render_template('result.html', score=score, total=len(questions))

if __name__ == '__main__':
    app.run(debug=True)