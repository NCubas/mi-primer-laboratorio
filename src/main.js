
document.querySelector('#app').innerHTML = `
  <div style="font-family: Arial; text-align: center; padding: 60px;">
    <h1>¡Hola, Nico! 👋</h1>
    <h2>Mi primera aplicación</h2>
    <p>Estoy aprendiendo a programar con JavaScript.</p>
    <button id="saludar">Hacer clic</button>
    <p id="mensaje"></p>
  </div>
`;

document.querySelector('#saludar').addEventListener('click', () => {
  document.querySelector('#mensaje').textContent =
    '¡Mi primera aplicación está funcionando!  Soy un genio Master en esto 🚀';
});
