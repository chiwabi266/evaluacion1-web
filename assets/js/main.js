// crea una tarjeta: función con parámetro
function createCard(title = 'Nueva tarjeta') {
  const container = document.getElementById('cards-container');
  if (!container) return; // condición: si no existe, salir

  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h4>${title}</h4>
    <p>Contenido generado dinámicamente.</p>
    <button class="remove-btn">Eliminar</button>
  `;
  container.appendChild(card);

  // manipulación DOM: evento para eliminar la tarjeta
  const btn = card.querySelector('.remove-btn');
  if (btn) btn.addEventListener('click', () => card.remove());
}

// Añadir tarjeta con contador
const addBtn = document.getElementById('add-btn');
if (addBtn) {
  addBtn.addEventListener('click', () => {
    const count = document.querySelectorAll('.card').length + 1;
    createCard('Tarjeta ' + count);
  });
}

// Toggle tema: función con parámetro opcional + condición
function toggleTheme(forceDark) {
  const body = document.body;
  if (typeof forceDark === 'boolean') {
    body.classList.toggle('dark', forceDark);
  } else {
    body.classList.toggle('dark');
  }
}

const themeBtn = document.getElementById('theme-btn');
if (themeBtn) themeBtn.addEventListener('click', () => toggleTheme());

// Preguntas FAQ: mostrar/ocultar respuestas (manipulación del DOM)
document.querySelectorAll('.q').forEach(q => {
  q.addEventListener('click', () => {
    const id = 'answer-' + q.dataset.q;
    const ans = document.getElementById(id);
    if (ans) ans.hidden = !ans.hidden; // condición simple
  });
});
