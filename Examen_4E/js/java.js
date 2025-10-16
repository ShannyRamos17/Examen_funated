window.addEventListener('load', () => {
  const usuario = localStorage.getItem('usuario');
  if (usuario) {
    document.getElementById('mensaje').textContent = `Bienvenido ${usuario}`;
  }
});


document.getElementById('userForm').addEventListener('submit', function(e) {
  e.preventDefault(); 

  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const edad = document.getElementById('edad').value;
  const pais = document.getElementById('pais').value;

  if (!nombre || !email || !edad || !pais) {
    const mensaje = document.getElementById('mensaje');
     mensaje.textContent = ` Completa todos los campos.`;
   
    return; 
  }

  localStorage.setItem('usuario', nombre);

     const mensaje = document.getElementById('mensaje');

    mensaje.textContent = ` Hi ${ nombre} , email ${ email} , tienes ${ edad} años y  tu pais es ${ pais}`;



  document.getElementById('userForm').reset();
});

