
const form = document.getElementById('form');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Dados enviados com sucesso!');
  form.reset();
});