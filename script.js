// Sample exercises. "correct" is the answer number, starting at 1.
const labs = {
  email: {
    scenario: 'An email says your pay is on hold. It asks you to sign in within 30 minutes. Payroll normally uses oak.example, but this message came from payroll@oak-pay.example.',
    question: 'What can you conclude from the message alone?',
    answers: ['It proves someone accessed the account.', 'It looks like phishing.', 'The word “payroll” proves it is genuine.'],
    correct: 2,
    reason: 'The different domain and the urgent deadline are warning signs. Neither proves anyone used the link. Check with payroll through a known contact.'
  },
  network: {
    scenario: 'A visitor needs internet access. Your home network also contains a private file server that the visitor should not be able to reach.',
    question: 'Which arrangement fits both requirements?',
    answers: ['Guest Wi-Fi isolated from the home network', 'A different Wi-Fi name with the same network access', 'The same Wi-Fi password for everyone'],
    correct: 1,
    reason: 'An isolated guest network can provide internet access while keeping local devices separate. A different network name alone does not enforce that separation.'
  },
  shell: {
    scenario: 'A small report contains four rows. Their levels are Info, Error, Warning and Error. Each row represents one event.',
    code: "$report | Where-Object { $_.Level -eq 'Error' }",
    question: 'How many rows does this filter return?',
    answers: ['One row', 'Three rows', 'Two rows'],
    correct: 3,
    reason: 'Where-Object tests each row. The second and fourth rows have the level Error, so both pass the filter.'
  }
};

// The layout switch keeps the same three buttons and changes their styling.
const layout = document.querySelector('#layout');
const cards = document.querySelector('#cards');
layout.addEventListener('click', () => {
  const isList = cards.classList.toggle('list');
  layout.querySelector('span').textContent = isList ? 'View as grid' : 'View as list';
});

// Open a lab, clear any previous answer and populate the dialog.
const dialog = document.querySelector('#lab');
const example = document.querySelector('#example');
const choices = document.querySelector('#choices');
const feedback = document.querySelector('#feedback');

function openLab(card) {
  const lab = labs[card.dataset.lab];
  document.querySelector('#lab-title').textContent = card.querySelector('.caption').firstChild.textContent.trim();
  document.querySelector('#scenario').textContent = lab.scenario;
  document.querySelector('#question').textContent = lab.question;
  example.hidden = !lab.code;
  example.textContent = lab.code || '';
  choices.replaceChildren();
  feedback.textContent = '';

  lab.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.textContent = answer;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const option of choices.children) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      const correct = index + 1 === lab.correct;
      feedback.className = correct ? 'correct' : 'retry';
      feedback.textContent = correct ? 'Correct. ' + lab.reason : 'Try again. ' + lab.reason;
    });
    choices.append(button);
  });

  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const card of document.querySelectorAll('.project')) {
  card.addEventListener('click', () => openLab(card));
}
