
const container = document.querySelector('.container');
const radios = document.querySelectorAll('input[name="flexwrap"]');

radios.forEach(radio => {
  radio.addEventListener('change', (e) => {
    const newClass = e.target.value;
    container.className = 'container ' + newClass;
  });
});