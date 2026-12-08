const onExecute = () => {
  let sencer = prompt('Introdueix sencer','');

  if ((sencer !== null) && (sencer.length > 0)) {
      const nombre = Number(sencer.trim());
      switch (nombre % 2) {
          case 0:
              alert('Número parell');
              break;
          case 1:
              alert('Número senar');
              break;
          default:
              alert('Entrada no vàlida');
      }
  } else {
      alert('Entrada no vàlida');
  }
}
document.getElementById('execute-javascript').onclick=onExecute;