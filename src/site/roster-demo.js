import { paths, roster } from './roster.js';

const button = document.querySelector('#run-sample');
let corrected = false;
button.hidden = false;
button.addEventListener('click', () => {
  corrected = !corrected;
  const { values, lines, visualIndex, hasExceptions } = roster(corrected);
  for (const field of document.querySelectorAll('[data-roster]')) {
    field.textContent = values[field.dataset.roster];
  }
  const { right } = paths(visualIndex, lines[visualIndex], lines.length);
  document.querySelector('#moving-line').setAttribute('d', right);
  document.querySelector('#main').classList.toggle('aligned', !hasExceptions);
  document.querySelector('#result').textContent =
    values.title + ' Agency: ' + values.agencyStatus + '. Client: ' + values.clientStatus + '. ' + values.status + '.';
});
