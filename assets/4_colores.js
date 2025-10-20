// 4_colores.js
// ===============================================
// Maneja clicks en cajas de colores y eventos del teclado
// ===============================================

// 1️⃣ Al hacer click en cualquier caja, se pinta de negro
const ids = ['div-azul', 'div-rojo', 'div-verde', 'div-amarillo'];

ids.forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('click', () => {
    el.style.backgroundColor = 'black';
    console.log(`${id} clickeado -> ahora negro`);
  });
});

// 2️⃣ Variable global para guardar color según tecla
let colorGuardado = '';

// Elementos del DOM
const keyDiv = document.getElementById('key');
const contenedor = document.getElementById('contenedorGenerados');

// 3️⃣ Función que crea un nuevo div con color
function crearDiv(color) {
  const nuevo = document.createElement('div');
  nuevo.style.width = '200px';
  nuevo.style.height = '200px';
  nuevo.style.background = color;
  nuevo.style.border = '2px solid black';
  contenedor.appendChild(nuevo);
}

// 4️⃣ Escuchamos las teclas presionadas
document.addEventListener('keydown', function (event) {
  const tecla = event.key.toLowerCase();

  // Mapa de teclas a colores (para a/s/d)
  const mapaColores = {
    a: 'pink',
    s: 'orange',
    d: 'lightblue'
  };

  if (mapaColores[tecla]) {
    // Guardar color en variable global y aplicarlo al div 'key'
    colorGuardado = mapaColores[tecla];
    keyDiv.style.background = colorGuardado;
    console.log(`Tecla ${tecla.toUpperCase()} -> color guardado: ${colorGuardado}`);
    return;
  }

  // Teclas que crean nuevos divs (q/w/e)
  if (tecla === 'q') {
    crearDiv('purple');
    console.log('Tecla Q -> crea div morado');
  } else if (tecla === 'w') {
    crearDiv('gray');
    console.log('Tecla W -> crea div gris');
  } else if (tecla === 'e') {
    crearDiv('brown');
    console.log('Tecla E -> crea div café');
  }

});
