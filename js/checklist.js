/* Interaktiv tekshiruv ro'yxati (holat brauzerda saqlanadi) */
function initChecklist(key, items) {
  const box = document.getElementById('checklist');
  const bar = document.getElementById('checkBar');
  const status = document.getElementById('checkStatus');
  let checked = JSON.parse(localStorage.getItem(key) || '[]').filter(i => i < items.length);

  function render() {
    box.innerHTML = items.map((t, i) =>
      `<label><input type="checkbox" data-i="${i}" ${checked.includes(i) ? 'checked' : ''}> ${t}</label>`).join('');
    update();
  }
  function update() {
    bar.style.width = Math.round(checked.length / items.length * 100) + '%';
    if (checked.length === items.length) {
      status.textContent = '✅ Barcha shartlar bajarildi — setap tayyor!';
      status.style.color = 'var(--bull)';
    } else {
      status.textContent = `${checked.length} / ${items.length} shart bajarildi — hali kirmang.`;
      status.style.color = checked.length >= items.length - 2 ? 'var(--accent)' : 'var(--muted)';
    }
    localStorage.setItem(key, JSON.stringify(checked));
  }
  box.addEventListener('change', e => {
    const i = +e.target.dataset.i;
    checked = e.target.checked ? [...checked, i] : checked.filter(x => x !== i);
    update();
  });
  document.getElementById('checkReset').addEventListener('click', () => { checked = []; render(); });
  render();
}
