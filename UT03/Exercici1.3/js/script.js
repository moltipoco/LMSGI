const originalArray = [];
let sortedArray = [];
let paraula = '';
const demanaParaula = (index) => {
  return prompt('Introdueix paraula ' + index + ':', '');
}
const rellenarArray = (arrayToFill) => {
  for (let i=0; i < 3; i++) {
    paraula = demanaParaula(i + 1);
    if (paraula !== null && paraula.trim().length > 0) {
      arrayToFill.push(paraula.trim());
    } else {
      alert('Paraula nula');
      break;
    }
  }
  return arrayToFill;
}
const onExecute = () => {
  rellenarArray(originalArray);
  if (originalArray.length === 3) {
    //ES2023 https://www.w3schools.com/js/js_2023.asp
    sortedArray = originalArray.toSorted();
  } else {
    alert("Debe introducir 3 palabras");
    return;
  }
  //document.getElementById('result').innerText = sortedArray;
  alert(sortedArray);
}
document.getElementById('execute-javascript').onclick=onExecute;