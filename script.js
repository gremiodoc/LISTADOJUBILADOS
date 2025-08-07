async function cargarDatos() {
  const respuesta = await fetch('LISTADO.csv');
  const texto = await respuesta.text();
  const filas = texto.trim().split('\n').slice(1);
  const tabla = document.querySelector('#tabla tbody');

  filas.forEach(fila => {
    const columnas = fila.split(',');
    const tr = document.createElement('tr');
    columnas.forEach(col => {
      const td = document.createElement('td');
      td.textContent = col;
      tr.appendChild(td);
    });
    tabla.appendChild(tr);
  });

  document.getElementById('busqueda').addEventListener('input', function () {
    const valor = this.value.toLowerCase();
    const filas = tabla.querySelectorAll('tr');
    filas.forEach(fila => {
      const textoFila = fila.textContent.toLowerCase();
      fila.style.display = textoFila.includes(valor) ? '' : 'none';
    });
  });
}
cargarDatos();
