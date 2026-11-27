// Guardo los elementos del HTML que voy a usar desde JavaScript.
const palette = document.getElementById('palette');
const size = document.getElementById('size');
const format = document.getElementById('format');
const status = document.getElementById('status');
// Estos son los seis colores con los que empieza la página.
let colors = [
  { hue: 24, saturation: 26, lightness: 35, locked: false },
  { hue: 23, saturation: 26, lightness: 59, locked: false },
  { hue: 30, saturation: 32, lightness: 78, locked: false },
  { hue: 38, saturation: 45, lightness: 91, locked: false },
  { hue: 102, saturation: 14, lightness: 69, locked: false },
  { hue: 158, saturation: 15, lightness: 45, locked: false }
];

// Genera un número entero entre el mínimo y el máximo, incluidos los dos.
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Creo un color HSL nuevo. Al principio no está bloqueado.
function randomColor() {
  return { hue: randomNumber(0, 359), saturation: randomNumber(15, 90), lightness: randomNumber(15, 85), locked: false };
}

// Armo el texto HSL para que CSS pueda mostrar el color.
function toHsl(color) {
  return `hsl(${color.hue}, ${color.saturation}%, ${color.lightness}%)`;
}

// Convertir HSL a RGB usando el croma y el sector del tono.
function toRgb(color) {
  const saturation = color.saturation / 100;
  const lightness = color.lightness / 100;
  const hue = color.hue;
  // El croma indica la diferencia entre el canal más alto y el más bajo.
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const intermediate = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const offset = lightness - chroma / 2;
  // Según el tono, reparto el croma entre los tres canales RGB.
  let red = 0, green = 0, blue = 0;
  if (hue < 60) { red = chroma; green = intermediate; }
  else if (hue < 120) { red = intermediate; green = chroma; }
  else if (hue < 180) { green = chroma; blue = intermediate; }
  else if (hue < 240) { green = intermediate; blue = chroma; }
  else if (hue < 300) { red = intermediate; blue = chroma; }
  else { red = chroma; blue = intermediate; }
  // Paso los valores a la escala de 0 a 255 y redondeo.
  return [Math.round((red + offset) * 255), Math.round((green + offset) * 255), Math.round((blue + offset) * 255)];
}

// Cada canal RGB pasa a hexadecimal y debe tener dos caracteres.
function toHex(color) {
  const rgb = toRgb(color);
  let result = '#';
  for (let i = 0; i < rgb.length; i++) {
    result += rgb[i].toString(16).padStart(2, '0');
  }
  return result.toUpperCase();
}

// Devuelvo el código según el formato que eligió el usuario.
function colorCode(color) {
  if (format.value === 'HSL') return toHsl(color);
  if (format.value === 'RGBA') return `rgba(${toRgb(color).join(', ')}, 1)`;
  return toHex(color);
}

// Borro las tarjetas anteriores y las vuelvo a crear con los colores actuales.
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
    // El botón cambia el estado de bloqueo sin cambiar el color.
    const lockButton = card.querySelector('.lock');
    lockButton.addEventListener('click', function () {
      color.locked = !color.locked;
      lockButton.textContent = color.locked ? '🔒' : '🔓';
      lockButton.setAttribute('aria-pressed', color.locked);
    });
    // Copio el código que corresponde al formato actual.
    card.querySelector('.copy').addEventListener('click', function () {
      copyColor(colorCode(color));
    });
    palette.appendChild(card);
  }
}

// Intento copiar al portapapeles y muestro un mensaje si no se puede.
async function copyColor(code) {
  try {
    await navigator.clipboard.writeText(code);
    status.textContent = `Color copiado: ${code}`;
  } catch (error) {
    status.textContent = 'No se pudo copiar automáticamente. Selecciona el código y cópialo.';
  }
}

// Reemplazo solo los colores que no están bloqueados.
function generatePalette() {
  for (let i = 0; i < colors.length; i++) {
    if (!colors[i].locked) colors[i] = randomColor();
  }
  renderPalette();
  status.textContent = 'Paleta generada.';
}

// Agrego o quito colores según la cantidad seleccionada.
size.addEventListener('change', function () {
  const amount = Number(size.value);
  while (colors.length < amount) colors.push(randomColor());
  while (colors.length > amount) colors.pop();
  renderPalette();
});
// Al cambiar el formato vuelvo a mostrar las tarjetas, sin generar otros colores.
format.addEventListener('change', renderPalette);
document.getElementById('generate').addEventListener('click', generatePalette);
// La barra espaciadora genera una paleta cuando el foco está en el body.
document.addEventListener('keydown', function (event) {
  if (event.code === 'Space' && event.target === document.body && !event.repeat) {
    event.preventDefault();
    generatePalette();
  }
});
// Muestro la paleta inicial al cargar la página.
renderPalette();
