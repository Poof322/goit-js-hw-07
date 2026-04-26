const inputEl = document.querySelector('#name-input');
const spanEl = document.querySelector('#name-output');
inputEl.addEventListener('input', e => {
  const value = e.currentTarget.value.trim();
  if (value === '') {
    spanEl.textContent = 'Anonymous';
  } else {
    spanEl.textContent = value;
  }
});
