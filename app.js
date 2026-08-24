(function () {
  const STORAGE_KEY = 'ledger.tasks.v1';

  const sheet = document.getElementById('sheet');
  const form = document.getElementById('entryForm');
  const input = document.getElementById('entryInput');
  const emptyNote = document.getElementById('emptyNote');
  const openCount = document.getElementById('openCount');
  const doneCount = document.getElementById('doneCount');
  const clearDoneBtn = document.getElementById('clearDone');
  const filterButtons = document.querySelectorAll('.filter-bar__item');

  let tasks = load();
  let filter = 'all';

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      /* storage unavailable, continue in-memory */
    }
  }

  function addTask(text) {
    tasks.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      text: text,
      done: false
    });
    save();
    render();
  }

  function toggleTask(id) {
    const t = tasks.find(t => t.id === id);
    if (t) t.done = !t.done;
    save();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    save();
    render();
  }

  function clearDone() {
    tasks = tasks.filter(t => !t.done);
    save();
    render();
  }

  function checkSvg() {
    return '<svg viewBox="0 0 22 22"><path d="M5 11.5l4 4 8-9"/></svg>';
  }

  function render() {
    const visible = tasks.filter(t => {
      if (filter === 'open') return !t.done;
      if (filter === 'done') return t.done;
      return true;
    });

    sheet.innerHTML = '';

    visible.forEach(t => {
      const li = document.createElement('li');
      li.className = 'task' + (t.done ? ' is-done' : '');

      const btn = document.createElement('button');
      btn.className = 'task__check';
      btn.setAttribute('aria-label', t.done ? 'Tandai belum selesai' : 'Tandai selesai');
      btn.innerHTML = checkSvg();
      btn.addEventListener('click', () => toggleTask(t.id));

      const span = document.createElement('span');
      span.className = 'task__text';
      span.textContent = t.text;

      const del = document.createElement('button');
      del.className = 'task__delete';
      del.setAttribute('aria-label', 'Hapus tugas');
      del.textContent = '✕';
      del.addEventListener('click', () => deleteTask(t.id));

      li.appendChild(btn);
      li.appendChild(span);
      li.appendChild(del);
      sheet.appendChild(li);
    });

    emptyNote.hidden = visible.length !== 0;

    const openN = tasks.filter(t => !t.done).length;
    const doneN = tasks.length - openN;

    openCount.textContent = openN;
    doneCount.textContent = doneN + ' selesai';
    clearDoneBtn.hidden = doneN === 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    addTask(val);
    input.value = '';
    input.focus();
  });

  clearDoneBtn.addEventListener('click', clearDone);

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filter = btn.dataset.filter;
      filterButtons.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      render();
    });
  });

  render();
})();
