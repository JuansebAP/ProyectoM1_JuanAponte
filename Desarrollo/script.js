const palette = document.getElementById('palette');
const size = document.getElementById('size');
const format = document.getElementById('format');
const status = document.getElementById('status');
let colors = [
  { h: 24, s: 26, l: 35, locked: false },
  { h: 23, s: 26, l: 59, locked: false },
  { h: 30, s: 32, l: 78, locked: false },
  { h: 38, s: 45, l: 91, locked: false },
  { h: 102, s: 14, l: 69, locked: false },
  { h: 158, s: 15, l: 45, locked: false }
];

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomColor() {
  return { h: randomNumber(0, 359), s: randomNumber(15, 90), l: randomNumber(15, 85), locked: false };
}

function toHsl(color) {
  return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
}

// Convertir HSL a RGB usando el croma y el sector del tono.
function toRgb(color) {
  const s = color.s / 100;
  const l = color.l / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((color.h / 60) % 2 - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (color.h < 60) { r = c; g = x; }
  else if (color.h < 120) { r = x; g = c; }
  else if (color.h < 180) { g = c; b = x; }
  else if (color.h < 240) { g = x; b = c; }
  else if (color.h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

function toHex(color) {
  const rgb = toRgb(color);
  let result = '#';
  for (let i = 0; i < rgb.length; i++) {
    result += rgb[i].toString(16).padStart(2, '0');
  }
  return result.toUpperCase();
}

function colorCode(color) {
  if (format.value === 'HSL') return toHsl(color);
  if (format.value === 'RGBA') return `rgba(${toRgb(color).join(', ')}, 1)`;
  return toHex(color);
}

function renderPalette() {
  palette.innerHTML = '';
  for (let i = 0; i < colors.length; i++) {
    const color = colors[i];
    const card = document.createElement('article');
    card.className = 'color-card';
    card.innerHTML = `<div class="swatch" style="background-color: ${toHsl(color)}">
      <button type="button" class="lock" aria-pressed="${color.locked}" aria-label="Bloquear color ${i + 1}">${color.locked ? '🔒' : '🔓'}</button>
    </div><div class="color-info"><span class="code">${colorCode(color)}</span>
      <button type="button" class="copy" aria-label="Copiar color ${i + 1}">Copiar</button></div>`;
    const lockButton = card.querySelector('.lock');
    lockButton.addEventListener('click', function () {
      color.locked = !color.locked;
      lockButton.textContent = color.locked ? '🔒' : '🔓';
      lockButton.setAttribute('aria-pressed', color.locked);
    });
    card.querySelector('.copy').addEventListener('click', function () {
      copyColor(colorCode(color));
    });
    palette.appendChild(card);
  }
}

async function copyColor(code) {
  try {
    await navigator.clipboard.writeText(code);
    status.textContent = `Color copiado: ${code}`;
  } catch (error) {
    status.textContent = 'No se pudo copiar automáticamente. Selecciona el código y cópialo.';
  }
}

function generatePalette() {
  for (let i = 0; i < colors.length; i++) {
    if (!colors[i].locked) colors[i] = randomColor();
  }
  renderPalette();
  status.textContent = 'Paleta generada.';
}

size.addEventListener('change', function () {
  const amount = Number(size.value);
  while (colors.length < amount) colors.push(randomColor());
  while (colors.length > amount) colors.pop();
  renderPalette();
});
format.addEventListener('change', renderPalette);
document.getElementById('generate').addEventListener('click', generatePalette);
document.addEventListener('keydown', function (event) {
  if (event.code === 'Space' && event.target === document.body && !event.repeat) {
    event.preventDefault();
    generatePalette();
  }
});
renderPalette();
