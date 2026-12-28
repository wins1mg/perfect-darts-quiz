(() => {
  const questions = window.QUIZ_QUESTIONS || [];
  const studyNotes = window.STUDY_NOTES || [];
  const $ = (id) => document.getElementById(id);
  const setup = $('setup'), quiz = $('quiz'), result = $('result'), study = $('study');
  const categorySelect = $('category');
  let round = [], position = 0, score = 0, selected = null, answered = false;

  const categories = [...new Set(questions.map(q => q.category))];
  $('total-count').textContent = `${questions.length} 問収録`;
  const categoryCounts = categories.map(category => ({category, count: questions.filter(q => q.category === category).length}));
  categorySelect.innerHTML = '<option value="all">すべての分野（' + questions.length + '問）</option>' + categoryCounts.map(item => `<option value="${escapeHtml(item.category)}">${escapeHtml(item.category)}（${item.count}問）</option>`).join('');
  $('category-summary').innerHTML = categoryCounts.map(item => `<div class="category-count"><span>${escapeHtml(item.category)}</span><strong>${item.count}<small>問</small></strong></div>`).join('');
  renderStudyNotes();

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function show(section) { [setup, quiz, result, study].forEach(el => el.hidden = el !== section); }
  function start() {
    const chosen = categorySelect.value;
    const pool = questions.filter(q => chosen === 'all' || q.category === chosen).map(q => ({...q}));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const requested = $('question-count').value;
    round = requested === 'all' ? pool : pool.slice(0, Math.min(Number(requested), pool.length));
    position = 0; score = 0; show(quiz); renderQuestion(); window.scrollTo({top:0,behavior:'smooth'});
  }
  function renderQuestion() {
    const q = round[position]; selected = null; answered = false;
    $('question-category').textContent = q.category;
    $('progress-label').textContent = `${position + 1} / ${round.length}`;
    $('progress-bar').style.width = `${(position / round.length) * 100}%`;
    $('question-type').textContent = 'SELECT · 選択問題';
    $('question-text').textContent = q.question;
    $('answer-options').replaceChildren();
    $('answer-hint').hidden = true;
    q.options.forEach((option, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'option';
      button.innerHTML = `<span class="option-key">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(option)}</span>`;
      button.addEventListener('click', () => {
        if (answered) return;
        selected = index; $('answer-hint').hidden = true;
        [...$('answer-options').children].forEach((item, i) => item.classList.toggle('selected', i === index));
      });
      $('answer-options').append(button);
    });
    $('feedback').hidden = true; $('submit-button').hidden = false;
  }
  function submit(event) {
    event.preventDefault(); if (answered) return;
    if (selected === null) { $('answer-hint').hidden = false; return; }
    const q = round[position]; answered = true;
    const correct = selected === q.correctIndex; if (correct) score++;
    const feedback = $('feedback'); feedback.className = `feedback ${correct ? 'correct' : 'incorrect'}`; feedback.hidden = false;
    $('feedback-icon').textContent = correct ? '✓' : '↺';
    $('feedback-result').textContent = correct ? '正解！' : '不正解';
    $('answer-reveal').textContent = `正解：${q.options[q.correctIndex]}`;
    $('explanation').textContent = q.explanation;
    $('source').innerHTML = `出典：<a href="${q.sourceUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(q.sourceLabel)} ↗</a>`;
    $('submit-button').hidden = true;
    $('next-button').textContent = position + 1 < round.length ? '次の問題へ →' : '結果を見る →';
  }
  function next() {
    if (position + 1 < round.length) { position++; renderQuestion(); window.scrollTo({top:0,behavior:'smooth'}); return; }
    $('progress-bar').style.width = '100%';
    $('score-line').textContent = `${round.length}問中 ${score}問正解`;
    show(result); window.scrollTo({top:0,behavior:'smooth'});
  }
  function renderStudyNotes() {
    $('study-count').textContent = `${studyNotes.length} テーマ`;
    const list = $('study-list');
    studyNotes.forEach((note, index) => {
      const details = document.createElement('details'); details.className = 'study-item';
      const summary = document.createElement('summary');
      summary.innerHTML = `<span class="study-number">${String(index + 1).padStart(2, '0')}</span><span>${escapeHtml(note.topic)}</span>`;
      const body = document.createElement('div'); body.className = 'study-body';
      const questionLabel = document.createElement('p'); questionLabel.className = 'study-label'; questionLabel.textContent = '想定問題';
      const question = document.createElement('p'); question.className = 'study-question'; question.textContent = note.question;
      const answerLabel = document.createElement('p'); answerLabel.className = 'study-label'; answerLabel.textContent = '模範解答';
      const answer = document.createElement('p'); answer.className = 'study-answer'; answer.textContent = note.answer;
      body.append(questionLabel, question, answerLabel, answer); details.append(summary, body); list.append(details);
    });
  }

  $('start-button').addEventListener('click', start);
  $('study-button').addEventListener('click', () => { show(study); window.scrollTo({top:0,behavior:'smooth'}); });
  $('study-back-button').addEventListener('click', () => show(setup));
  $('study-bottom-back-button').addEventListener('click', () => { show(setup); window.scrollTo({top:0,behavior:'smooth'}); });
  $('answer-form').addEventListener('submit', submit);
  $('next-button').addEventListener('click', next);
  $('quit-button').addEventListener('click', () => show(setup));
  $('restart-button').addEventListener('click', () => show(setup));
})();
