with open(r'C:\Users\naras\.gemini\antigravity\scratch\e-ayurvedic-ai-doctor\packages\shared\src\constants\prakriti-questions.ts', encoding='utf-8') as f:
    text = f.read()

import re
questions = re.findall(r"question:\s*'([^']+)'", text)
print('Total Prakriti questions in shared:', len(questions))
for i, q in enumerate(questions):
    print(f'{i+1}: {q}')
