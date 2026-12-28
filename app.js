(() => {
  const questions = window.QUIZ_QUESTIONS || [];
  const $ = (id) => document.getElementById(id);
  const setup = $('setup'), quiz = $('quiz'), result = $('result');
  const categorySelect = $('category');
  let round = [], position = 0, score = 0, selected = null, answered = false;

  const categories = [...new Set(questions.map(q => q.category))];
  $('total-count').textContent = `${questions.length} 問収録`;
  categorySelect.innerHTML = '<option value="all">すべての分野</option>' + categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function show(section) { [setup, quiz, result].forEach(el => el.hidden = el !== section); }
  function start() {
    const chosen = categorySelect.value;
    round = questions.filter(q => chosen === 'all' || q.category === chosen)
      .map(q => ({...q})).sort(() => Math.random() - .5);
    position = 0; score = 0; show(quiz); renderQuestion();
  }
  function renderQuestion() {
    const q = round[position]; selected = null; answered = false;
    $('question-category').textContent = q.category;
    $('progress-label').textContent = `${position + 1} / ${round.length}`;
    $('progress-bar').style.width = `${(position / round.length) * 100}%`;
    $('question-type').textContent = q.type === 'written' ? 'WRITE · 記述問題' : 'SELECT · 選択問題';
    $('question-text').textContent = q.question;
    $('answer-options').replaceChildren(); $('written-wrap').hidden = q.type !== 'written';
    $('written-answer').value = '';
    if (q.type === 'choice') {
      q.options.forEach((option, index) => {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'option';
        button.innerHTML = `<span class="option-key">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(option)}</span>`;
        button.addEventListener('click', () => {
          if (answered) return;
          selected = index;
          [...$('answer-options').children].forEach((item, i) => item.classList.toggle('selected', i === index));
        });
        $('answer-options').append(button);
      });
    }
    $('feedback').hidden = true; $('submit-button').hidden = false; $('submit-button').disabled = false;
  }
  function normalize(text) {
    return String(text).toLowerCase().normalize('NFKC').replace(/[\s、。・,.，．!！?？「」『』()（）:：]/g, '').replace(/点$/,'');
  }
  function grade(q, answer) {
    if (q.type === 'choice') return answer === q.correctIndex;
    const normalized = normalize(answer);
    if (!normalized) return false;
    const accepted = (q.acceptedAnswers || []).some(a => normalize(a) === normalized);
    const keywords = q.requiredKeywords || [];
    const keywordMatch = keywords.length > 0 && keywords.every(word => normalized.includes(normalize(word)));
    return accepted || keywordMatch;
  }
  function submit(event) {
    event.preventDefault(); if (answered) return;
    const q = round[position];
    if (q.type === 'choice' && selected === null) { $('question-text').focus?.(); return; }
    const answer = q.type === 'choice' ? selected : $('written-answer').value.trim();
    if (q.type === 'written' && !answer) { $('written-answer').focus(); return; }
    answered = true;
    const correct = grade(q, answer); if (correct) score++;
    const feedback = $('feedback'); feedback.className = `feedback ${correct ? 'correct' : 'incorrect'}`; feedback.hidden = false;
    $('feedback-icon').textContent = correct ? '✓' : '↺';
    $('feedback-result').textContent = correct ? '正解！' : '不正解';
    $('answer-reveal').textContent = q.type === 'choice' ? `正解：${q.options[q.correctIndex]}` : `模範解答：${q.displayAnswer}`;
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
  $('start-button').addEventListener('click', start);
  $('answer-form').addEventListener('submit', submit);
  $('next-button').addEventListener('click', next);
  $('quit-button').addEventListener('click', () => show(setup));
  $('restart-button').addEventListener('click', () => show(setup));
})();
