const onExecute = () => {
  sencer = prompt('Introduce número de mes(1-12):','');
  if ((sencer === null) || (sencer.trim().length === 0)) {
    alert("Mes no vàlid");
    return;
  }
  switch(Number(sencer.trim())){
    case 1:
    case 2:
    case 12:
      alert("Hivern");
      break;
    case 3:
    case 4:
    case 5:
      alert("Primavera");
      break;
    case 6:
    case 7:
    case 8:
      alert("Estiu");
      break;
    case 9:
    case 10:
    case 11:
      alert("Tardor");
      break;
    default:
      alert("Mes no vàlid");
  }
}

document.getElementById('execute-javascript').onclick=onExecute;