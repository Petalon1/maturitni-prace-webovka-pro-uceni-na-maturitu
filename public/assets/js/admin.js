const typeSelect = document.querySelector('#question-type');
const answerFields = document.querySelector('#answer-fields');
const form = document.querySelector('#question-form');
const items = document.querySelector('#question-items');
const listCount = document.querySelector('#list-count');
const questions = [];
let editingIndex = -1;

function renderAnswerFields(type, values = [], correct = 0) {
  answerFields.innerHTML = '';
  if (type === 'vyber') {
    const label = document.createElement('label'); label.textContent = 'Možnosti odpovědí'; answerFields.append(label);
    for (let i = 0; i < 4; i++) {
      const row = document.createElement('div'); row.className = 'answer-option';
      const radio = document.createElement('input'); radio.type = 'radio'; radio.name = 'correct-answer'; radio.value = i; radio.checked = i === correct;
      const input = document.createElement('input'); input.type = 'text'; input.name = 'option'; input.placeholder = `Možnost ${i + 1}`; input.value = values[i] || ''; input.required = true;
      row.append(radio, input); answerFields.append(row);
    }
  } else if (type === 'text') {
    const label = document.createElement('label'); label.htmlFor = 'correct-text'; label.textContent = 'Správná odpověď';
    const input = document.createElement('input'); input.id = 'correct-text'; input.name = 'correct-text'; input.placeholder = 'Zadej správnou odpověď'; input.value = values[0] || ''; input.required = true;
    answerFields.append(label, input);
  } else {
    const label = document.createElement('label'); label.htmlFor = 'correct-bool'; label.textContent = 'Správná odpověď';
    const select = document.createElement('select'); select.id = 'correct-bool'; select.name = 'correct-bool';
    select.innerHTML = '<option value="true">Pravda</option><option value="false">Nepravda</option>'; select.value = values[0] || 'true'; answerFields.append(label, select);
  }
}
function renderList() {
  items.innerHTML = '';
  if (!questions.length) items.innerHTML = '<div class="empty-state">Zatím zde nejsou žádné otázky.</div>';
  questions.forEach((q, i) => {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'question-item';
    const title = document.createElement('strong'); title.textContent = q.text;
    const meta = document.createElement('small'); meta.textContent = `${q.topic} · ${q.typeLabel}`;
    button.append(title, meta); button.addEventListener('click', () => loadQuestion(i)); items.append(button);
  });
  listCount.textContent = questions.length;
}
function loadQuestion(index) {
  const q = questions[index]; editingIndex = index;
  document.querySelector('#form-title').textContent = 'Upravit otázku';
  document.querySelector('#question-topic').value = q.topic;
  typeSelect.value = q.type; document.querySelector('#question-text').value = q.text;
  document.querySelector('#question-explanation').value = q.explanation;
  renderAnswerFields(q.type, q.values, q.correct); window.location.hash = 'otazky';
}
typeSelect.addEventListener('change', () => renderAnswerFields(typeSelect.value));
document.querySelector('#new-question').addEventListener('click', () => { form.reset(); editingIndex = -1; document.querySelector('#form-title').textContent = 'Nová otázka'; renderAnswerFields(typeSelect.value); document.querySelector('#question-topic').focus(); });
document.querySelector('#cancel-edit').addEventListener('click', () => { editingIndex = -1; document.querySelector('#form-title').textContent = 'Nová otázka'; renderAnswerFields(typeSelect.value); });
form.addEventListener('submit', event => {
  event.preventDefault(); const type = typeSelect.value;
  const values = type === 'vyber' ? Array.from(form.querySelectorAll('input[name="option"]')).map(x => x.value.trim()) : [type === 'text' ? form.querySelector('[name="correct-text"]').value.trim() : form.querySelector('[name="correct-bool"]').value];
  const correct = type === 'vyber' ? Number(form.querySelector('input[name="correct-answer"]:checked')?.value ?? 0) : 0;
  const labels = {vyber:'Výběr z možností',text:'Textová odpověď',pravda_nepravda:'Pravda / nepravda'};
  const q = {topic:form.tema.value.trim(),type,text:form.text.value.trim(),values,correct,explanation:form.vysvetleni.value.trim(),typeLabel:labels[type]};
  if (editingIndex >= 0) questions[editingIndex] = q; else questions.push(q);
  renderList(); form.reset(); editingIndex = -1; document.querySelector('#form-title').textContent = 'Nová otázka'; renderAnswerFields(typeSelect.value);
});
renderAnswerFields(typeSelect.value); renderList();
