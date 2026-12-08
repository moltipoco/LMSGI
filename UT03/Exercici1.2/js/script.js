const onExecute = () => {
  const preuString = prompt('Introduce precio producto','');
  let preu= Number.MIN_SAFE_INTEGER, porcentaje= Number.MIN_SAFE_INTEGER;

  if ((preuString !== null) && (preuString.trim().length > 0)) {
    preu = Number(preuString.trim());
    if ((Number.isNaN(preu)) || (preu === Number.POSITIVE_INFINITY) || (preu < 0)) {
      alert('Valor no vàlid');
      return;
    }
  }

  const porcentajeString = prompt('Introduce precio porcentaje producto (0-100)','');

  if ((porcentajeString !== null) && (porcentajeString.trim().length > 0)) {
    porcentaje = Number(porcentajeString.trim());
    if ((Number.isNaN(porcentaje)) || (porcentaje < 0) || (porcentaje > 100)) {
      alert('Valor no vàlid');
      return;
    }
  }

  let preuFinal = preu * ( 1 - porcentaje / 100.0);
  let preuDosDecimals = preuFinal.toFixed(2);
  alert('Preu final: '+parseFloat(preuDosDecimals)+' €');
}

document.getElementById('execute-javascript').onclick=onExecute;