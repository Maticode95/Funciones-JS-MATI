// script.js

// Función pintar: recibe el elemento clickeado y un color por parámetro.
// Si no se pasa color, usa "green" por defecto.
function pintar(elemento, color = 'green') {
  elemento.style.backgroundColor = color;
  console.log(`El elemento ${elemento.id} se pintó de ${color}`);
}

// Seleccionamos el div
const ele = document.getElementById('ele1');

// Agregamos el evento con addEventListener
ele.addEventListener('click', function() {
  // Pasamos el elemento clickeado (this) y el color amarillo
  pintar(this, 'yellow');
});
