/**
 * ==========================================================================
 * EVALUACIÓN INTERACTIVA - DARK MODE SPA APPLICATION
 * Pure Vanilla JavaScript - Zero external runtime dependencies
 * Highly optimized for 60fps performance with single-item DOM rendering
 * ==========================================================================
 */

(function () {
  'use strict';

  // --- STATE ---
  let questionsPool = []; // Original 278 questions
  let shuffledQuestions = []; // Active randomized questions
  let currentIndex = 0; // Current active question index (0 to 277)
  let userAnswers = {}; // Map of { questionId: Set of selected option indices }
  let flaggedQuestions = new Set(); // Set of flagged questionIds
  let timerInterval = null;
  let elapsedSeconds = 0;
  let currentReviewFilter = 'all';

  // --- DOM ELEMENTS ---
  const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    results: document.getElementById('results-screen')
  };

  const elements = {
    startBtn: document.getElementById('start-quiz-btn'),
    restartBtn: document.getElementById('restart-quiz-btn'),
    scrollReviewBtn: document.getElementById('scroll-review-btn'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    flagBtn: document.getElementById('flag-btn'),
    flagText: document.getElementById('flag-text'),
    questionContainer: document.getElementById('question-container'),
    currentIndex: document.getElementById('current-q-index'),
    totalCount: document.getElementById('total-q-count'),
    answeredCount: document.getElementById('answered-count'),
    progressBar: document.getElementById('progress-bar'),
    timerDisplay: document.getElementById('timer-display'),
    openJumpBtn: document.getElementById('open-jump-btn'),
    finishBtnHeader: document.getElementById('finish-btn-header'),

    // Modals
    jumpModal: document.getElementById('jump-modal'),
    closeJumpBtn: document.getElementById('close-jump-modal'),
    closeJumpFooter: document.getElementById('close-jump-footer'),
    jumpGrid: document.getElementById('jump-grid'),

    finishModal: document.getElementById('finish-modal'),
    closeFinishBtn: document.getElementById('close-finish-modal'),
    cancelFinishBtn: document.getElementById('cancel-finish-btn'),
    confirmFinishBtn: document.getElementById('confirm-finish-btn'),
    modalAnsweredNum: document.getElementById('modal-answered-num'),
    modalPendingNum: document.getElementById('modal-pending-num'),
    unansweredWarning: document.getElementById('unanswered-warning'),

    // Results
    statusBadge: document.getElementById('status-badge'),
    scoreDisplay: document.getElementById('score-display'),
    scorePct: document.getElementById('score-pct'),
    statCorrect: document.getElementById('stat-correct'),
    statIncorrect: document.getElementById('stat-incorrect'),
    statUnanswered: document.getElementById('stat-unanswered'),
    statTime: document.getElementById('stat-time'),
    reviewList: document.getElementById('review-list'),
    countAll: document.getElementById('count-all'),
    countIncorrect: document.getElementById('count-incorrect'),
    countCorrect: document.getElementById('count-correct'),
    countUnanswered: document.getElementById('count-unanswered')
  };

  // --- FISHER-YATES SHUFFLE ---
  function shuffleArray(arr) {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
    return array;
  }

  // --- FORMAT TIME ---
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  // --- TIMER MANAGEMENT ---
  function startTimer() {
    stopTimer();
    elapsedSeconds = 0;
    elements.timerDisplay.textContent = '00:00';
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      elements.timerDisplay.textContent = formatTime(elapsedSeconds);
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // --- INITIALIZATION ---
  function init() {
    if (typeof QUESTIONS_DATA !== 'undefined' && Array.isArray(QUESTIONS_DATA) && QUESTIONS_DATA.length > 0) {
      questionsPool = QUESTIONS_DATA;
    } else {
      // Fallback: fetch questions.json
      fetch('questions.json')
        .then(res => res.json())
        .then(data => {
          questionsPool = data;
        })
        .catch(err => {
          console.error('Error cargando preguntas:', err);
          alert('No se pudieron cargar las preguntas del cuestionario.');
        });
    }

    bindEvents();
  }

  // --- EVENT BINDINGS ---
  function bindEvents() {
    elements.startBtn.addEventListener('click', startQuiz);
    elements.restartBtn.addEventListener('click', startQuiz);

    elements.prevBtn.addEventListener('click', goToPrevQuestion);
    elements.nextBtn.addEventListener('click', goToNextQuestion);
    elements.flagBtn.addEventListener('click', toggleFlagCurrentQuestion);

    elements.openJumpBtn.addEventListener('click', openJumpModal);
    elements.closeJumpBtn.addEventListener('click', closeJumpModal);
    elements.closeJumpFooter.addEventListener('click', closeJumpModal);

    elements.finishBtnHeader.addEventListener('click', openFinishModal);
    elements.closeFinishBtn.addEventListener('click', closeFinishModal);
    elements.cancelFinishBtn.addEventListener('click', closeFinishModal);
    elements.confirmFinishBtn.addEventListener('click', submitQuiz);

    elements.scrollReviewBtn.addEventListener('click', () => {
      document.getElementById('review-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Review Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentReviewFilter = e.target.getAttribute('data-filter');
        renderReviewList();
      });
    });

    // Keyboard navigation
    window.addEventListener('keydown', handleKeyboardNav);

    // Close modals on click outside
    window.addEventListener('click', (e) => {
      if (e.target === elements.jumpModal) closeJumpModal();
      if (e.target === elements.finishModal) closeFinishModal();
    });
  }

  function handleKeyboardNav(e) {
    if (!screens.quiz.classList.contains('active')) return;
    if (elements.jumpModal.classList.contains('active') || elements.finishModal.classList.contains('active')) {
      if (e.key === 'Escape') {
        closeJumpModal();
        closeFinishModal();
      }
      return;
    }

    if (e.key === 'ArrowLeft') {
      goToPrevQuestion();
    } else if (e.key === 'ArrowRight') {
      goToNextQuestion();
    } else if (e.key >= '1' && e.key <= '9') {
      const optIdx = parseInt(e.key, 10) - 1;
      const optionCards = elements.questionContainer.querySelectorAll('.option-card');
      if (optionCards[optIdx]) {
        optionCards[optIdx].click();
      }
    }
  }

  // --- SCREEN SWITCHER ---
  function showScreen(name) {
    Object.keys(screens).forEach(key => {
      if (key === name) {
        screens[key].classList.add('active');
      } else {
        screens[key].classList.remove('active');
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- START / RESTART QUIZ ---
  function startQuiz() {
    if (!questionsPool || questionsPool.length === 0) {
      alert('Cargando banco de preguntas... Por favor, reintenta en un momento.');
      return;
    }

    // 1. Shuffle all questions with Fisher-Yates
    shuffledQuestions = shuffleArray(questionsPool);

    // 2. Reset state
    currentIndex = 0;
    userAnswers = {};
    flaggedQuestions.clear();
    currentReviewFilter = 'all';

    // 3. UI setups
    elements.totalCount.textContent = shuffledQuestions.length;
    updateAnsweredStats();
    startTimer();

    // 4. Show Quiz Screen & render first question
    showScreen('quiz');
    renderCurrentQuestion();
  }

  // --- RENDER CURRENT QUESTION (Optimized for 60fps) ---
  function renderCurrentQuestion() {
    const q = shuffledQuestions[currentIndex];
    if (!q) return;

    // Update Header counters
    elements.currentIndex.textContent = currentIndex + 1;
    elements.progressBar.style.width = `${((currentIndex + 1) / shuffledQuestions.length) * 100}%`;
    updateAnsweredStats();

    // Update Previous / Next Buttons
    elements.prevBtn.disabled = (currentIndex === 0);
    if (currentIndex === shuffledQuestions.length - 1) {
      elements.nextBtn.innerHTML = `Finalizar <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    } else {
      elements.nextBtn.innerHTML = `Siguiente <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
    }

    // Update Flag button state
    const isFlagged = flaggedQuestions.has(q.id);
    elements.flagBtn.classList.toggle('flagged', isFlagged);
    elements.flagText.textContent = isFlagged ? 'Pregunta marcada' : 'Marcar pregunta';

    // Render Question Card
    const isSingle = (q.type === 'single');
    const selectedSet = userAnswers[q.id] || new Set();

    const typeBadgeClass = isSingle ? 'type-single' : 'type-multiple';
    const typeBadgeText = isSingle ? '● Selección Única' : '■ Selección Múltiple';
    const hintText = isSingle
      ? 'Selecciona una sola opción'
      : `Selecciona todas las opciones que correspondan (${q.correctCount} correctas)`;

    const indicatorShape = isSingle ? 'circle' : 'square';

    let optionsHtml = '';
    q.options.forEach((opt, optIndex) => {
      const isSelected = selectedSet.has(optIndex);
      optionsHtml += `
        <div class="option-card ${isSelected ? 'selected' : ''}" 
             data-index="${optIndex}" 
             tabindex="0" 
             role="${isSingle ? 'radio' : 'checkbox'}" 
             aria-checked="${isSelected}">
          <div class="indicator ${indicatorShape}">
            <span class="indicator-icon">${isSingle ? '' : '✓'}</span>
          </div>
          <div class="option-text">${escapeHtml(opt.text)}</div>
        </div>
      `;
    });

    elements.questionContainer.innerHTML = `
      <article class="question-card">
        <div class="card-top">
          <div class="question-type-badge ${typeBadgeClass}">${typeBadgeText}</div>
        </div>
        <h2 class="question-prompt">${escapeHtml(q.question)}</h2>
        <p class="instruction-hint">${hintText}</p>
        <div class="options-list" role="${isSingle ? 'radiogroup' : 'group'}">
          ${optionsHtml}
        </div>
      </article>
    `;

    // Attach click and key listeners to option cards
    const optionCards = elements.questionContainer.querySelectorAll('.option-card');
    optionCards.forEach(card => {
      card.addEventListener('click', () => {
        const optIdx = parseInt(card.getAttribute('data-index'), 10);
        selectOption(q, optIdx);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  // --- SELECTION LOGIC ---
  function selectOption(question, optIndex) {
    if (!userAnswers[question.id]) {
      userAnswers[question.id] = new Set();
    }

    const selectedSet = userAnswers[question.id];

    if (question.type === 'single') {
      selectedSet.clear();
      selectedSet.add(optIndex);
    } else {
      // Multiple choice: toggle option
      if (selectedSet.has(optIndex)) {
        selectedSet.delete(optIndex);
      } else {
        selectedSet.add(optIndex);
      }
    }

    if (selectedSet.size === 0) {
      delete userAnswers[question.id];
    }

    // Refresh option cards in place without destroying DOM
    const cards = elements.questionContainer.querySelectorAll('.option-card');
    cards.forEach(card => {
      const idx = parseInt(card.getAttribute('data-index'), 10);
      const isSel = selectedSet.has(idx);
      card.classList.toggle('selected', isSel);
      card.setAttribute('aria-checked', isSel);
    });

    updateAnsweredStats();
  }

  // --- NAVIGATION ---
  function goToPrevQuestion() {
    if (currentIndex > 0) {
      currentIndex--;
      renderCurrentQuestion();
    }
  }

  function goToNextQuestion() {
    if (currentIndex < shuffledQuestions.length - 1) {
      currentIndex++;
      renderCurrentQuestion();
    } else {
      // Reached the end: open confirmation modal
      openFinishModal();
    }
  }

  function toggleFlagCurrentQuestion() {
    const q = shuffledQuestions[currentIndex];
    if (!q) return;

    if (flaggedQuestions.has(q.id)) {
      flaggedQuestions.delete(q.id);
    } else {
      flaggedQuestions.add(q.id);
    }

    const isFlagged = flaggedQuestions.has(q.id);
    elements.flagBtn.classList.toggle('flagged', isFlagged);
    elements.flagText.textContent = isFlagged ? 'Pregunta marcada' : 'Marcar pregunta';
  }

  function updateAnsweredStats() {
    const answeredCount = Object.keys(userAnswers).length;
    elements.answeredCount.textContent = answeredCount;
  }

  // --- JUMP MODAL ---
  function openJumpModal() {
    elements.jumpGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    shuffledQuestions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'jump-btn';
      btn.textContent = idx + 1;
      btn.setAttribute('aria-label', `Pregunta ${idx + 1}`);

      if (idx === currentIndex) {
        btn.classList.add('current');
      }
      if (userAnswers[q.id] && userAnswers[q.id].size > 0) {
        btn.classList.add('answered');
      }
      if (flaggedQuestions.has(q.id)) {
        btn.classList.add('flagged');
      }

      btn.addEventListener('click', () => {
        currentIndex = idx;
        renderCurrentQuestion();
        closeJumpModal();
      });

      fragment.appendChild(btn);
    });

    elements.jumpGrid.appendChild(fragment);
    elements.jumpModal.classList.add('active');
  }

  function closeJumpModal() {
    elements.jumpModal.classList.remove('active');
  }

  // --- FINISH MODAL ---
  function openFinishModal() {
    const answeredCount = Object.keys(userAnswers).length;
    const total = shuffledQuestions.length;
    const pendingCount = total - answeredCount;

    elements.modalAnsweredNum.textContent = answeredCount;
    elements.modalPendingNum.textContent = pendingCount;

    if (pendingCount > 0) {
      elements.unansweredWarning.style.display = 'flex';
    } else {
      elements.unansweredWarning.style.display = 'none';
    }

    elements.finishModal.classList.add('active');
  }

  function closeFinishModal() {
    elements.finishModal.classList.remove('active');
  }

  // --- SUBMIT & EVALUATION ---
  function submitQuiz() {
    closeFinishModal();
    stopTimer();

    // Calculate score
    let correctTotal = 0;
    let incorrectTotal = 0;
    let unansweredTotal = 0;

    const evaluationDetails = shuffledQuestions.map((q, idx) => {
      const userSelected = userAnswers[q.id] || new Set();
      const hasAnswered = userSelected.size > 0;

      // Identify correct option indices
      const correctIndices = new Set();
      q.options.forEach((opt, oIdx) => {
        if (opt.isCorrect) correctIndices.add(oIdx);
      });

      let isCorrect = false;
      if (!hasAnswered) {
        unansweredTotal++;
      } else {
        // Must match exact set of correct options
        const matchAllCorrect = [...correctIndices].every(idx => userSelected.has(idx));
        const noExtraWrong = [...userSelected].every(idx => correctIndices.has(idx));
        isCorrect = matchAllCorrect && noExtraWrong;

        if (isCorrect) {
          correctTotal++;
        } else {
          incorrectTotal++;
        }
      }

      return {
        question: q,
        orderIndex: idx + 1,
        hasAnswered,
        isCorrect,
        userSelected,
        correctIndices
      };
    });

    const totalQuestions = shuffledQuestions.length;
    const percentage = Math.round((correctTotal / totalQuestions) * 100);

    // Update Result UI
    elements.scoreDisplay.textContent = `${correctTotal} / ${totalQuestions}`;
    elements.scorePct.textContent = `${percentage}% de aciertos`;

    elements.statCorrect.textContent = correctTotal;
    elements.statIncorrect.textContent = incorrectTotal;
    elements.statUnanswered.textContent = unansweredTotal;
    elements.statTime.textContent = formatTime(elapsedSeconds);

    if (percentage >= 90) {
      elements.statusBadge.className = 'score-badge-status status-passed';
      elements.statusBadge.textContent = '🌟 EXCELENTE';
    } else if (percentage >= 60) {
      elements.statusBadge.className = 'score-badge-status status-passed';
      elements.statusBadge.textContent = '🎉 APROBADO';
    } else {
      elements.statusBadge.className = 'score-badge-status status-failed';
      elements.statusBadge.textContent = '⚠️ NO APROBADO (Requiere Práctica)';
    }

    // Filter counts
    elements.countAll.textContent = totalQuestions;
    elements.countIncorrect.textContent = incorrectTotal;
    elements.countCorrect.textContent = correctTotal;
    elements.countUnanswered.textContent = unansweredTotal;

    // Cache evaluation for review rendering
    window._quizEvaluation = evaluationDetails;

    renderReviewList();
    showScreen('results');
  }

  // --- RENDER REVIEW LIST ---
  function renderReviewList() {
    const details = window._quizEvaluation || [];
    elements.reviewList.innerHTML = '';

    const filtered = details.filter(item => {
      if (currentReviewFilter === 'all') return true;
      if (currentReviewFilter === 'correct') return item.isCorrect;
      if (currentReviewFilter === 'incorrect') return item.hasAnswered && !item.isCorrect;
      if (currentReviewFilter === 'unanswered') return !item.hasAnswered;
      return true;
    });

    if (filtered.length === 0) {
      elements.reviewList.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-dim);">
          No hay preguntas para mostrar en esta categoría.
        </div>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach(item => {
      const q = item.question;
      const card = document.createElement('article');
      card.className = 'review-item-card';

      let tagClass = 'tag-unanswered';
      let tagText = 'Sin responder';
      if (item.hasAnswered) {
        if (item.isCorrect) {
          tagClass = 'tag-correct';
          tagText = '✓ Correcta';
        } else {
          tagClass = 'tag-incorrect';
          tagText = '✗ Fallo';
        }
      }

      let optionsHtml = '';
      q.options.forEach((opt, oIdx) => {
        const isUserChoice = item.userSelected.has(oIdx);
        const isRightAnswer = item.correctIndices.has(oIdx);

        let optClass = '';
        let badgeHtml = '';

        if (isRightAnswer && isUserChoice) {
          optClass = 'is-correct-answer';
          badgeHtml = '<span class="review-badge-indicator badge-correct">✓ Tu respuesta correcta</span>';
        } else if (isRightAnswer && !isUserChoice) {
          optClass = 'is-correct-answer';
          badgeHtml = '<span class="review-badge-indicator badge-correct">✓ Respuesta correcta</span>';
        } else if (!isRightAnswer && isUserChoice) {
          optClass = 'is-wrong-selection';
          badgeHtml = '<span class="review-badge-indicator badge-incorrect">✗ Tu selección</span>';
        }

        optionsHtml += `
          <div class="review-opt ${optClass}">
            <span>${escapeHtml(opt.text)}</span>
            ${badgeHtml}
          </div>
        `;
      });

      card.innerHTML = `
        <div class="review-item-top">
          <div class="review-q-meta">
            <span class="review-q-num">Pregunta ${item.orderIndex}</span>
            <span class="result-tag ${tagClass}">${tagText}</span>
          </div>
          <span style="font-size: 0.8rem; color: var(--text-dim);">${q.type === 'single' ? 'Opción única' : 'Opción múltiple'}</span>
        </div>
        <div class="review-q-text">${escapeHtml(q.question)}</div>
        <div class="review-options">
          ${optionsHtml}
        </div>
      `;

      fragment.appendChild(card);
    });

    elements.reviewList.appendChild(fragment);
  }

  // --- UTILS ---
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
