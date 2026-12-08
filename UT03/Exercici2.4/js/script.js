
const onExecute = () => {
  document.getElementById('modeNit').addEventListener('click', (e)=>{
    e.preventDefault();
    document.querySelector('body').classList.toggle('nit');
  });
}

document.addEventListener('DOMContentLoaded',onExecute);