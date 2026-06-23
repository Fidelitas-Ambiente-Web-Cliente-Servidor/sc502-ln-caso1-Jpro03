const menu = [
  { nombre: 'Bruschetta Clásica', descripcion: 'Pan tostado con tomate y albahaca fresca', precio: 4500, categoria: 'Entrada' },
  { nombre: 'Tabla de Quesos', descripcion: 'Selección de quesos importados con mermelada', precio: 7800,  categoria: 'Entrada' },
  { nombre: 'Lomo al Vino Tinto', descripcion: 'Lomo de res en reducción de vino tinto', precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara', descripcion: 'Pasta con tocino, huevo y queso parmesano', precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha', descripcion: 'Filete de salmón con vegetales al vapor', precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú', descripcion: 'Postre italiano con café y mascarpone', precio: 5200,  categoria: 'Postre' },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá',    precio: 4800,  categoria: 'Postre' },
];

const reservas = [];
let categoriaActual = 'Todos';

// createlement
function renderMenu() {
  const contenedorMenu = document.getElementById('contenedor-menu');
  contenedorMenu.innerHTML = '';

  const platosMostrar = categoriaActual === 'Todos'
    ? menu
    : menu.filter(function (plato) {
        return plato.categoria === categoriaActual;
      });

  platosMostrar.forEach(function (plato) {
    const columna = document.createElement('div');
    columna.classList.add('col-12', 'col-md-6', 'col-lg-4');

    const card = document.createElement('article');
    card.classList.add('card-plato');

    const nombre = document.createElement('h3');
    nombre.textContent = plato.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = plato.descripcion;

    const precio = document.createElement('p');
    precio.classList.add('precio');
    precio.textContent = plato.precio.toLocaleString('es-CR', {
      style: 'currency',
      currency: 'CRC',
      minimumFractionDigits: 0
    });

    const categoria = document.createElement('span');
    categoria.classList.add('categoria');
    categoria.textContent = plato.categoria;

    card.appendChild(nombre);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(categoria);
    columna.appendChild(card);
    contenedorMenu.appendChild(columna);
  });
}

// Se filtra el menu
function filtrarCategoria(categoria) {
  categoriaActual = categoria;

  const botones = document.querySelectorAll('.btn-filtro');
  botones.forEach(function (boton) {
    boton.classList.remove('activo');

    if (boton.dataset.categoria === categoria) {
      boton.classList.add('activo');
    }
  });

  renderMenu();
}

// Se validanlos campos y da la falla en el Dom
function validarFormulario() {
  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const fecha = document.getElementById('fecha').value;
  const personas = document.getElementById('personas').value;
  const btnReservar = document.getElementById('btn-reservar');

  const errorNombre = document.getElementById('error-nombre');
  const errorCorreo = document.getElementById('error-correo');
  const errorFecha = document.getElementById('error-fecha');
  const errorPersonas = document.getElementById('error-personas');

  let formularioValido = true;

  errorNombre.textContent = '';
  errorCorreo.textContent = '';
  errorFecha.textContent = '';
  errorPersonas.textContent = '';

  const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nombre === '') {
    errorNombre.textContent = 'El nombre completo es obligatorio.';
    formularioValido = false;
  } else if (nombre.length < 5) {
    errorNombre.textContent = 'El nombre debe tener minimo 5 caracteres.';
    formularioValido = false;
  } else if (!regexNombre.test(nombre)) {
    errorNombre.textContent = 'El nombre solo debe contener letras y espacios.';
    formularioValido = false;
  }

  if (correo === '') {
    errorCorreo.textContent = 'El correo electrónico es obligatorio.';
    formularioValido = false;
  } else if (!regexCorreo.test(correo)) {
    errorCorreo.textContent = 'Digite un correo electronico válido.';
    formularioValido = false;
  }

  if (fecha === '') {
    errorFecha.textContent = 'La fecha de reserva es obligatoria.';
    formularioValido = false;
  } else {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const fechaSeleccionada = new Date(fecha + 'T00:00:00');

    if (fechaSeleccionada < hoy) {
      errorFecha.textContent = 'La fecha no puede ser una fecha pasada.';
      formularioValido = false;
    }
  }

  if (personas === '') {
    errorPersonas.textContent = 'El numero de personas es obligatorio.';
    formularioValido = false;
  } else if (Number(personas) < 1 || Number(personas) > 20) {
    errorPersonas.textContent = 'El numero de personas debe estar entre 1 y 20.';
    formularioValido = false;
  }

  btnReservar.disabled = !formularioValido;
  return formularioValido;
}

// Agrega una reserva
function agregarReserva() {
  if (!validarFormulario()) {
    return;
  }

  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const fecha = document.getElementById('fecha').value;
  const hora = document.getElementById('hora').value;
  const personas = Number(document.getElementById('personas').value);

  const nuevaReserva = {
    nombre: nombre,
    correo: correo,
    fecha: fecha,
    hora: hora,
    personas: personas
  };

  reservas.push(nuevaReserva);

  const tablaReservas = document.getElementById('tabla-reservas');
  const fila = document.createElement('tr');
  fila.classList.add('fila-reserva');

  if (personas >= 6) {
    fila.classList.add('reserva-grande');
  }

  const celdaNombre = document.createElement('td');
  celdaNombre.textContent = nombre;

  const celdaCorreo = document.createElement('td');
  celdaCorreo.textContent = correo;

  const celdaFecha = document.createElement('td');
  celdaFecha.textContent = fecha;

  const celdaHora = document.createElement('td');
  celdaHora.textContent = hora;

  const celdaPersonas = document.createElement('td');
  celdaPersonas.textContent = personas;

  fila.appendChild(celdaNombre);
  fila.appendChild(celdaCorreo);
  fila.appendChild(celdaFecha);
  fila.appendChild(celdaHora);
  fila.appendChild(celdaPersonas);

  tablaReservas.appendChild(fila);

  document.getElementById('form-reserva').reset();
  document.getElementById('btn-reservar').disabled = true;

  actualizarResumen();
}

// enseña la reserva
function actualizarResumen() {
  const resumen = document.getElementById('resumen');
  const totalReservas = reservas.length;
  const totalPersonas = reservas.reduce(function (total, reserva) {
    return total + reserva.personas;
  }, 0);

  let reservaMayorTexto = 'Ninguna';

  if (reservas.length > 0) {
    const reservaMayor = reservas.reduce(function (mayor, actual) {
      return actual.personas > mayor.personas ? actual : mayor;
    });

    reservaMayorTexto = reservaMayor.nombre + ' con ' + reservaMayor.personas + ' personas';
  }

  resumen.innerHTML =
    'Total de reservas registradas: ' + totalReservas + '<br>' +
    'Total de personas esperadas: ' + totalPersonas + '<br>' +
    'Reserva con mayor número de personas: ' + reservaMayorTexto;
}

// Inicializa cuando el DOM está listo.
document.addEventListener('DOMContentLoaded', function () {
  renderMenu();

  const botonesFiltro = document.querySelectorAll('.btn-filtro');
  botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {
      filtrarCategoria(boton.dataset.categoria);
    });
  });

  const camposValidar = ['nombre', 'correo', 'fecha', 'personas'];
  camposValidar.forEach(function (idCampo) {
    document.getElementById(idCampo).addEventListener('input', validarFormulario);
  });

  document.getElementById('form-reserva').addEventListener('submit', function (e) {
    e.preventDefault();
    agregarReserva();
  });
});
