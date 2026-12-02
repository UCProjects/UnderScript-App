const input = document.getElementById('query');
const count = document.getElementById('count');
const previous = document.getElementById('previous');
const next = document.getElementById('next');

function refresh() {
  const empty = !input.value;
  previous.disabled = empty;
  next.disabled = empty;
  if (empty) count.textContent = '';
}

input.addEventListener('input', () => {
  refresh();
  findBar.query(input.value);
});

document.addEventListener('keydown', (event) => {
  const command = navigator.platform.startsWith('Mac') ? event.metaKey : event.ctrlKey;
  if (event.key === 'Escape') {
    findBar.close();
  } else if (event.key === 'Enter' && event.target === input || event.key === 'F3' || command && event.key.toLowerCase() === 'g') {
    if (input.value) findBar.step(!event.shiftKey);
  } else if (command && event.key.toLowerCase() === 'f') {
    input.focus();
    input.select();
  } else {
    return;
  }
  event.preventDefault();
});

previous.addEventListener('click', () => findBar.step(false));
next.addEventListener('click', () => findBar.step(true));
document.getElementById('close').addEventListener('click', () => findBar.close());

findBar.onOpen((query) => {
  if (input.value !== query) input.value = query;
  refresh();
  input.focus();
  input.select();
});

findBar.onCount((label) => {
  count.textContent = input.value ? label : '';
});

refresh();
