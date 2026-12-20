// A visual walkthrough only. No connection to PowerShell or a directory.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const box = byId('leaver-demo');
  const digits = byId('demo-digits');
  const note = byId('lookup-note');
  const stages = ['lookup', 'review', 'done'];
  let stage = 'lookup';
  let selectedCode = '';

  function show(next) {
    stage = next;
    for (const key of stages) byId('walk-' + key).hidden = (key !== next);
    const step = stages.indexOf(next) + 1;
    byId('walk-step').textContent = 'Step ' + step + ' of 3';
    byId('walk-progress').style.width = (step * 100 / 3) + '%';
    byId(next + '-title').focus();
  }

  function clearNote() {
    digits.removeAttribute('aria-invalid');
    note.textContent = '';
  }

  function lookup() {
    if (stage !== 'lookup') return;
    const code = digits.value;
    if (code !== '214' && code !== '241') {
      digits.setAttribute('aria-invalid', 'true');
      note.textContent = 'User not found';
      digits.focus();
      digits.select();
      return;
    }
    clearNote();
    selectedCode = code;
    const matches = code === '214';
    byId('matched-name').textContent = matches ? 'Alex Morgan' : 'Jordan Lee';
    byId('matched-code').textContent = matches ? 'DEMO-214' : 'DEMO-241';
    // The mismatch path is teaching material for this fictional example.
    byId('walk-match').hidden = !matches;
    byId('walk-mismatch').hidden = matches;
    show('review');
  }

  function restart(message) {
    selectedCode = '';
    digits.value = '214';
    clearNote();
    show('lookup');
    note.textContent = message;
    digits.focus();
    digits.select();
  }

  digits.value = '214';
  digits.addEventListener('input', () => {
    digits.value = digits.value.replace(/[^0-9]/g, '').slice(0, 3);
    clearNote();
  });
  digits.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.repeat) {
      event.preventDefault();
      lookup();
    }
  });
  byId('lookup-button').addEventListener('click', lookup);
  byId('try-typo').addEventListener('click', () => {
    digits.value = '241';
    lookup();
  });
  byId('try-missing').addEventListener('click', () => {
    digits.value = '999';
    lookup();
  });
  byId('confirm-demo').addEventListener('click', () => {
    if (stage === 'review' && selectedCode === '214') show('done');
  });
  byId('cancel-demo').addEventListener('click', () => restart('Cancelled. The sample account is still active.'));
  byId('correct-demo').addEventListener('click', () => restart('The sample account is unchanged. Try 214.'));
  byId('reset-demo').addEventListener('click', () => restart(''));
  box.hidden = false;
})();
