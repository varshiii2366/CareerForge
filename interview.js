// ============================================================
// interview.js — Interview Preparation Module
// ============================================================

const QUESTIONS = {
  technical: {
    easy: [
      { q:'What is the difference between == and === in JavaScript?', a:'== checks value equality with type coercion, while === checks both value and type (strict equality). Always prefer === to avoid unexpected type conversions.' },
      { q:'What is a REST API?', a:'REST (Representational State Transfer) API is an architectural style for designing networked applications. It uses HTTP methods (GET, POST, PUT, DELETE) and is stateless, meaning each request contains all needed information.' },
      { q:'What is the difference between a stack and a queue?', a:'A stack follows LIFO (Last In First Out) – like a stack of plates. A queue follows FIFO (First In First Out) – like a queue at a counter. Both are linear data structures.' },
      { q:'What is version control and why is it important?', a:'Version control (e.g., Git) tracks changes in code over time, allows multiple developers to collaborate, lets you revert to previous states, and maintains a full history of changes.' },
      { q:'What is the difference between HTML, CSS, and JavaScript?', a:'HTML defines the structure/content, CSS handles the styling/layout, and JavaScript adds interactivity and dynamic behavior to web pages.' },
    ],
    medium: [
      { q:'Explain the concept of closures in JavaScript.', a:'A closure is a function that remembers its outer scope even when executed outside that scope. It "closes over" variables from the enclosing function. Useful for data privacy and creating factory functions.' },
      { q:'What is Big O notation? Give examples.', a:'Big O notation describes algorithm time/space complexity. O(1) = constant, O(n) = linear, O(n²) = quadratic, O(log n) = logarithmic. Example: linear search is O(n), binary search is O(log n).' },
      { q:'What is the difference between SQL and NoSQL databases?', a:'SQL databases are relational, use structured schemas and SQL queries (e.g., MySQL, PostgreSQL). NoSQL databases are non-relational, flexible schema, better for unstructured data (e.g., MongoDB, Redis).' },
      { q:'Explain the MVC architecture pattern.', a:'MVC separates an application into Model (data/business logic), View (UI/presentation), and Controller (handles user input, coordinates model & view). Promotes separation of concerns and maintainability.' },
      { q:'What is the difference between synchronous and asynchronous programming?', a:'Synchronous code runs line by line, blocking until each operation completes. Asynchronous code allows operations to run concurrently without blocking, using callbacks, promises, or async/await.' },
    ],
    hard: [
      { q:'Explain the event loop in Node.js.', a:'Node.js uses a single-threaded event loop with a call stack, event queue, and libuv thread pool. Async operations are offloaded; when complete, callbacks are added to the queue. The event loop processes them when the stack is clear.' },
      { q:'Design a URL shortening system like bit.ly.', a:'Use a key generation service to create 6-7 char unique keys. Store mapping in a database (original URL → short key). Use a CDN + cache (Redis) for hot URLs. Handle redirects with 301/302. Consider rate limiting and analytics.' },
      { q:'What are SOLID principles? Explain each.', a:'S-Single Responsibility, O-Open/Closed, L-Liskov Substitution, I-Interface Segregation, D-Dependency Inversion. These are OOP design principles for maintainable, scalable code.' },
      { q:'Explain the CAP theorem in distributed systems.', a:'CAP states a distributed system can only guarantee 2 of 3: Consistency (all nodes see same data), Availability (every request gets a response), Partition Tolerance (system works despite network failures). NoSQL systems often sacrifice consistency for availability.' },
    ]
  },
  hr: {
    easy: [
      { q:'Tell me about yourself.', a:'Start with education, mention 2-3 key skills or projects, state your career goal and why you\'re excited about this role. Keep it under 2 minutes. Focus on what\'s relevant to the job.' },
      { q:'Why do you want to work here?', a:'Research the company! Mention specific products/culture/mission. Example: "I admire your focus on X. My skills in Y align perfectly and I\'d love to contribute to your team\'s work on Z."' },
      { q:'What are your strengths?', a:'Choose 2-3 genuine strengths relevant to the role. Back each with a brief example. E.g., "I\'m a fast learner – I picked up React in 2 weeks and built a project with it."' },
      { q:'Where do you see yourself in 5 years?', a:'Show ambition and alignment with the company. E.g., "I see myself as a senior developer, having led meaningful projects and grown within a team like yours."' },
    ],
    medium: [
      { q:'Tell me about a challenge you faced and how you solved it.', a:'Use the STAR method: Situation, Task, Action, Result. Describe a real technical or team challenge, steps you took, and the positive outcome. Focus on your role and learning.' },
      { q:'Why are you leaving your current role / Why do you want to leave college into industry?', a:'Stay positive. For freshers: "I\'m excited to apply my academic knowledge in real-world projects and contribute to a professional team." Avoid saying you\'re just looking for money.' },
      { q:'How do you handle tight deadlines?', a:'Mention prioritization, breaking tasks into smaller steps, communicating early if something\'s at risk, and staying calm under pressure. Give a real example if possible.' },
    ],
    hard: [
      { q:'Describe a time you disagreed with a team member. How did you handle it?', a:'Show maturity. Describe listening actively to their perspective, presenting your view with evidence, finding common ground, and ultimately prioritizing the project\'s success over personal ego.' },
      { q:'Tell me about a time you failed. What did you learn?', a:'Be honest but frame positively. Describe the failure briefly, take ownership, explain what you learned, and how you applied that learning going forward. Avoid blaming others.' },
    ]
  },
  behavioral: {
    easy: [
      { q:'Describe a project you are most proud of.', a:'Walk through a specific project: what it was, your role, technologies used, challenges faced, and the outcome. Emphasize impact and what you personally contributed.' },
      { q:'How do you stay updated with new technologies?', a:'Mention specific resources: reading docs, following tech blogs (Medium, Dev.to), YouTube channels, taking online courses (Coursera, Udemy), contributing to open source, or attending meetups.' },
    ],
    medium: [
      { q:'Give an example of when you worked in a team. What was your role?', a:'Describe a group project or hackathon. Explain how you collaborated, your specific contributions, how you resolved conflicts, and the team\'s achievement.' },
      { q:'Describe a situation where you had to learn something quickly.', a:'Use a real example – a new technology for a project, a new framework in a hackathon. Explain your learning strategy, resources used, and how quickly you became productive.' },
      { q:'How do you prioritize your tasks when you have multiple deadlines?', a:'Explain using methods like Eisenhower Matrix (urgent/important), writing task lists, time-blocking, communicating with stakeholders, and being transparent about realistic timelines.' },
    ],
    hard: [
      { q:'Tell me about a time you had to influence others without direct authority.', a:'Describe a situation where you convinced teammates through data, demos, or persuasion rather than authority. Show your communication and collaboration skills.' },
      { q:'Describe a time you took initiative beyond your role.', a:'Give an example where you identified a problem, proposed a solution, and executed it without being asked. Emphasize ownership mentality and impact on the team/project.' },
    ]
  }
};

let quizMode = false;
let quizIndex = 0;
let quizQuestions = [];
let quizScore = 0;

function loadQuestions() {
  const cat = document.getElementById('interviewCategory').value;
  const diff = document.getElementById('interviewDifficulty').value;
  const qs = (QUESTIONS[cat] || {})[diff] || [];

  document.getElementById('quizContainer').style.display = 'none';
  document.getElementById('questionsContainer').style.display = 'flex';

  if (!qs.length) {
    document.getElementById('questionsContainer').innerHTML =
      `<div style="color:var(--text-muted);font-size:.88rem">No questions found for this combination.</div>`;
    return;
  }

  document.getElementById('questionsContainer').innerHTML = qs.map((q, i) => `
    <div class="question-card">
      <div class="q-header">
        <div class="q-text">${i+1}. ${q.q}</div>
        <span class="q-badge badge-${diff}">${diff.charAt(0).toUpperCase()+diff.slice(1)}</span>
      </div>
      <button class="q-toggle" onclick="toggleAnswer(${i})">👁️ Show Answer</button>
      <div class="q-answer" id="qa_${i}">${q.a}</div>
    </div>
  `).join('');
}

function toggleAnswer(i) {
  const el = document.getElementById(`qa_${i}`);
  const isVisible = el.classList.contains('visible');
  el.classList.toggle('visible', !isVisible);
  const btn = el.previousElementSibling;
  btn.textContent = isVisible ? '👁️ Show Answer' : '🙈 Hide Answer';
}

function startQuiz() {
  const cat = document.getElementById('interviewCategory').value;
  const diff = document.getElementById('interviewDifficulty').value;
  quizQuestions = (QUESTIONS[cat] || {})[diff] || [];

  if (!quizQuestions.length) { showToast('No questions available for quiz!', 'error'); return; }

  quizMode = true;
  quizIndex = 0;
  quizScore = 0;

  document.getElementById('questionsContainer').style.display = 'none';
  document.getElementById('quizContainer').style.display = 'block';

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = document.getElementById('quizContainer');
  if (quizIndex >= quizQuestions.length) {
    const pct = Math.round((quizScore / quizQuestions.length) * 100);
    container.innerHTML = `
      <div class="quiz-card" style="margin:0 auto">
        <div style="font-size:3rem;margin-bottom:1rem">${pct >= 70 ? '🎉' : pct >= 40 ? '💪' : '📚'}</div>
        <h2 style="font-family:'Poppins',sans-serif;margin-bottom:.5rem">Quiz Complete!</h2>
        <p style="color:var(--text-muted);margin-bottom:1rem">You scored ${quizScore} / ${quizQuestions.length}</p>
        <div class="career-match">${pct}%</div>
        <div class="career-bar" style="max-width:200px;margin:.75rem auto">
          <div class="career-bar-fill" style="width:${pct}%"></div>
        </div>
        <p style="font-size:.85rem;color:var(--text-muted);margin:1rem 0">
          ${pct >= 70 ? 'Excellent! You are well-prepared for interviews.' : pct >= 40 ? 'Good effort! Review the topics you missed.' : 'Keep practicing! Review the answers and try again.'}
        </p>
        <button class="btn-primary" onclick="startQuiz()" style="margin-right:.5rem">🔄 Retry</button>
        <button class="btn-secondary" onclick="exitQuiz()">📋 Back to Q&A</button>
      </div>
    `;
    return;
  }

  const q = quizQuestions[quizIndex];
  // Generate distractor options (take parts of correct answer + random wrong ones)
  const correctShort = q.a.split('.')[0].substring(0, 80) + '...';
  const distractors = [
    'This is not a standard practice in modern software development.',
    'This refers to a deprecated concept no longer used in industry.',
    'This is the opposite of the correct definition.',
  ];
  const options = shuffle([correctShort, ...distractors.slice(0, 2)]);
  const correctIdx = options.indexOf(correctShort);

  container.innerHTML = `
    <div class="quiz-card" style="margin:0 auto">
      <div class="quiz-progress">Question ${quizIndex+1} of ${quizQuestions.length} • Score: ${quizScore}</div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options" id="quizOptions">
        ${options.map((opt, i) => `
          <button class="quiz-opt" onclick="answerQuiz(${i}, ${correctIdx}, this)">${String.fromCharCode(65+i)}. ${opt}</button>
        `).join('')}
      </div>
      <div id="quizFeedback" style="display:none;padding:.75rem;border-radius:8px;font-size:.85rem;margin-bottom:1rem;text-align:left"></div>
      <button id="quizNextBtn" class="btn-primary" onclick="nextQuestion()" style="display:none">Next Question →</button>
    </div>
  `;
}

function answerQuiz(chosen, correct, btn) {
  // Disable all buttons
  document.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
  const isCorrect = chosen === correct;
  if (isCorrect) quizScore++;

  btn.classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) {
    document.querySelectorAll('.quiz-opt')[correct].classList.add('correct');
  }

  const feedback = document.getElementById('quizFeedback');
  feedback.style.display = 'block';
  feedback.style.background = isCorrect ? 'rgba(16,185,129,.1)' : 'rgba(239,68,68,.1)';
  feedback.style.border = isCorrect ? '1px solid rgba(16,185,129,.3)' : '1px solid rgba(239,68,68,.3)';
  feedback.innerHTML = `<strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect'}</strong><br><small style="color:var(--text-muted)">${quizQuestions[quizIndex].a}</small>`;

  document.getElementById('quizNextBtn').style.display = 'inline-flex';
}

function nextQuestion() {
  quizIndex++;
  renderQuizQuestion();
}

function exitQuiz() {
  quizMode = false;
  document.getElementById('quizContainer').style.display = 'none';
  document.getElementById('questionsContainer').style.display = 'flex';
}

function shuffle(arr) {
  return arr.slice().sort(() => Math.random() - 0.5);
}

// Load questions by default when section is first shown
document.addEventListener('DOMContentLoaded', () => {
  // Pre-populate questions on first visit
  setTimeout(() => {
    if (document.getElementById('questionsContainer')) loadQuestions();
  }, 100);
});