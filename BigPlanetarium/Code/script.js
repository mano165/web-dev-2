/* ============================================================
   BigPlanetarium — Main JavaScript
   Description: Handles accordion interactions, quiz logic,
   and active navigation highlighting.
   Accessibility: All interactive elements use ARIA attributes
   and keyboard-accessible controls.

   AI assistance was used to help generate an initial stylesheet structure. 
   Styles were revised, tested, and updated during development.
   ============================================================ */


/* -------------------------------------------------------
   1. ACCORDION COMPONENT
   Lets users open/close FAQ panels. Uses aria-expanded
   so screen readers announce the state correctly.
------------------------------------------------------- */
function initAccordions() {
  const buttons = document.querySelectorAll('.accordion-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Find the panel controlled by this button
      const panelId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all other panels first
      buttons.forEach(otherBtn => {
        const otherId = otherBtn.getAttribute('aria-controls');
        const otherPanel = document.getElementById(otherId);
        otherBtn.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.classList.remove('open');
      });

      // Toggle current panel
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        if (panel) panel.classList.add('open');
      }
    });
  });
}

/* -------------------------------------------------------
   2. QUIZ COMPONENT
   A simple multiple-choice quiz on the Milky Way page.
   Gives users instant feedback on their answers.
------------------------------------------------------- */

const quizData = [
  {
    question: "How many stars are estimated to be in the Milky Way?",
    options: ["Around 100 billion", "Around 10 million", "Around 1 trillion", "Around 1 billion"],
    correct: 0,
    explanation: "The Milky Way is estimated to contain between 100 and 400 billion stars — an almost unimaginable number!"
  },
  {
    question: "What type of galaxy is the Milky Way?",
    options: ["Elliptical", "Irregular", "Barred Spiral", "Lenticular"],
    correct: 2,
    explanation: "The Milky Way is a barred spiral galaxy — it has a central bar-shaped region with spiral arms extending outward."
  },
  {
    question: "Approximately how wide is the Milky Way?",
    options: ["1,000 light-years", "10,000 light-years", "100,000 light-years", "1 million light-years"],
    correct: 2,
    explanation: "The Milky Way is approximately 100,000 light-years across — meaning light itself would take 100,000 years to cross it!"
  },
  {
    question: "What is at the centre of the Milky Way?",
    options: ["A neutron star", "A supermassive black hole", "A giant nebula", "The Sun"],
    correct: 1,
    explanation: "At the heart of the Milky Way sits Sagittarius A*, a supermassive black hole with a mass about 4 million times that of our Sun."
  },
  {
    question: "How long does it take our Solar System to orbit the Milky Way?",
    options: ["1 million years", "10 million years", "225 million years", "1 billion years"],
    correct: 2,
    explanation: "Our Solar System takes about 225–250 million years to complete one orbit of the Milky Way — this is called a 'galactic year'."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function initQuiz() {
  const quizContainer = document.getElementById('quiz-container');
  if (!quizContainer) return; // Only run on pages with a quiz

  renderQuestion();
}

function renderQuestion() {
  const quizContainer = document.getElementById('quiz-container');
  if (!quizContainer) return;

  const q = quizData[currentQuestion];

  quizContainer.innerHTML = `
    <p class="quiz-question" id="quiz-question-text">
      Question ${currentQuestion + 1} of ${quizData.length}: ${q.question}
    </p>
    <div class="quiz-options" role="group" aria-labelledby="quiz-question-text">
      ${q.options.map((option, i) => `
        <button 
          class="quiz-option" 
          onclick="handleAnswer(${i})"
          aria-label="Option ${i + 1}: ${option}"
        >${option}</button>
      `).join('')}
    </div>
    <div class="quiz-feedback" id="quiz-feedback" role="alert" aria-live="polite"></div>
    <button 
      class="btn btn-primary" 
      id="next-question-btn" 
      onclick="nextQuestion()"
      aria-label="Next question"
    >Next Question →</button>
    <p class="quiz-score" aria-live="polite">Score: ${score} / ${quizData.length}</p>
  `;

  answered = false;
}

function handleAnswer(selectedIndex) {
  if (answered) return; // Prevent multiple answers
  answered = true;

  const q = quizData[currentQuestion];
  const options = document.querySelectorAll('.quiz-option');
  const feedback = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('next-question-btn');

  // Disable all option buttons after answering
  options.forEach(btn => {
    btn.disabled = true;
    btn.style.cursor = 'default';
  });

  if (selectedIndex === q.correct) {
    // Correct answer
    score++;
    options[selectedIndex].classList.add('correct');
    feedback.textContent = `✅ Correct! ${q.explanation}`;
    feedback.className = 'quiz-feedback show correct-msg';
  } else {
    // Wrong answer — show correct answer too
    options[selectedIndex].classList.add('incorrect');
    options[q.correct].classList.add('correct');
    feedback.textContent = `❌ Not quite. ${q.explanation}`;
    feedback.className = 'quiz-feedback show incorrect-msg';
  }

  // Show next button (or finish message)
  if (currentQuestion < quizData.length - 1) {
    nextBtn.classList.add('show');
  } else {
    // Quiz finished
    nextBtn.textContent = 'See My Score';
    nextBtn.classList.add('show');
    nextBtn.onclick = showFinalScore;
  }

  // Update score display
  const scoreEl = document.querySelector('.quiz-score');
  if (scoreEl) scoreEl.textContent = `Score: ${score} / ${quizData.length}`;
}

function nextQuestion() {
  currentQuestion++;
  renderQuestion();
}

function showFinalScore() {
  const quizContainer = document.getElementById('quiz-container');
  const percent = Math.round((score / quizData.length) * 100);
  let message = '';

  if (percent === 100) message = "🌟 Perfect score! You're a true galaxy expert!";
  else if (percent >= 80) message = "🚀 Excellent! You know your Milky Way really well!";
  else if (percent >= 60) message = "🌙 Good effort! Keep exploring the cosmos!";
  else message = "🔭 Keep learning — space is full of wonders to discover!";

  quizContainer.innerHTML = `
    <div style="text-align:center; padding: 1rem 0;">
      <p style="font-family: var(--font-display); font-size: 3rem; color: var(--accent-gold);">${percent}%</p>
      <p style="font-size: 1.1rem; color: var(--text-primary); margin: 1rem 0;">${message}</p>
      <p style="color: var(--text-secondary);">You got <strong>${score}</strong> out of <strong>${quizData.length}</strong> questions right.</p>
      <button class="btn btn-primary mt-2" onclick="restartQuiz()" style="margin-top:1.5rem;">
        Try Again
      </button>
    </div>
  `;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  renderQuestion();
}


/* -------------------------------------------------------
   3. ACTIVE NAV LINK HIGHLIGHTING
   Adds the 'active' class to the current page's nav link
   so users always know where they are.
------------------------------------------------------- */
function highlightActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page'); // For screen readers
    }
  });
}


/* -------------------------------------------------------
   4. SCROLL REVEAL ANIMATION
   Cards and sections gently fade in as the user scrolls.
   Uses IntersectionObserver for performance.
------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.planet-card, .stat-item, .info-box, .content-section');

  // Add initial hidden state
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Observe elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger the animation slightly
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}


/* -------------------------------------------------------
   5. BACK TO TOP BUTTON
   Appears after scrolling 400px. Smooth scrolls to top.
------------------------------------------------------- */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top of page');
  btn.innerHTML = '↑';
  btn.style.cssText = `
    position:fixed; bottom:2rem; right:2rem;
    width:48px; height:48px; border-radius:50%;
    background:var(--accent-blue); color:#000;
    border:none; font-size:1.3rem; font-weight:bold;
    cursor:pointer; opacity:0; transform:translateY(20px);
    transition:opacity 0.3s ease, transform 0.3s ease;
    z-index:500; box-shadow:0 4px 20px rgba(79,195,247,0.4);
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    } else {
      btn.style.opacity = '0';
      btn.style.transform = 'translateY(20px)';
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* -------------------------------------------------------
   6. DARK / LIGHT MODE TOGGLE
   Adds a toggle button to the nav. Preference saved to
   localStorage so it persists across pages.
------------------------------------------------------- */
function injectLightModeStyles() {
  const style = document.createElement('style');
  style.textContent = `
    body.light-mode {
      --bg-dark: #f0f4f8;
      --bg-card: #ffffff;
      --text-primary: #1a202c;
      --text-secondary: #4a5568;
      --nav-bg: rgba(240,244,248,0.95);
      background-color: var(--bg-dark);
      background-image: none;
    }
    body.light-mode .planet-card { box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    body.light-mode table { background: #fff; }
    body.light-mode thead th { background: rgba(79,195,247,0.12); }
  `;
  document.head.appendChild(style);
}

function initThemeToggle() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const btn = document.createElement('button');
  btn.id = 'theme-toggle';
  btn.setAttribute('aria-label', 'Toggle light or dark mode');
  btn.style.cssText = `
    background:rgba(79,195,247,0.1); border:1px solid rgba(79,195,247,0.3);
    color:var(--text-primary); border-radius:20px; padding:0.35rem 0.9rem;
    font-size:0.85rem; cursor:pointer; transition:background 0.3s; white-space:nowrap;
  `;

  // Restore saved preference
  const saved = localStorage.getItem('bp-theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    btn.textContent = '🌙 Dark Mode';
  } else {
    btn.textContent = '☀️ Light Mode';
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    btn.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
    localStorage.setItem('bp-theme', isLight ? 'light' : 'dark');
  });

  nav.appendChild(btn);
}


/* -------------------------------------------------------
   7. PLANET TABLE FILTER (planets.html only)
   Filter table rows by planet type using buttons.
------------------------------------------------------- */
function initPlanetFilter() {
  const filterContainer = document.getElementById('planet-filter');
  if (!filterContainer) return;

  const buttons = filterContainer.querySelectorAll('.filter-btn');
  const rows = document.querySelectorAll('tbody tr');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter');
      rows.forEach(row => {
        const badge = row.querySelector('.type-badge');
        if (!badge) return;
        if (filter === 'all' || badge.textContent.trim().toLowerCase().includes(filter)) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}


/* -------------------------------------------------------
   8. INIT — Run everything when the page loads
------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  injectLightModeStyles();
  initAccordions();
  initQuiz();
  highlightActiveNav();
  initScrollReveal();
  initBackToTop();
  initThemeToggle();
  initPlanetFilter();
});
