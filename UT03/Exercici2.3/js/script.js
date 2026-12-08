function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0'); // Sumar 1 al mes
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

const onExecute = () => {
  document.getElementById('addRow').addEventListener('click', (e)=>{
    e.preventDefault();

    textNode = document.createTextNode('Registre');
    numberNode = document.createTextNode(Math.floor(Math.random() * 50) + 1);
    now = new Date();
    nowText = formatDate(now);
    dateNode = document.createTextNode(nowText);

    textTd = document.createElement('td');
    textTd.appendChild(textNode)

    numberTd = document.createElement('td');
    numberTd.appendChild(numberNode);

    dateTd = document.createElement('td');
    dateTd.appendChild(dateNode);

    trNode = document.createElement('tr');
    trNode.appendChild(textTd)
    trNode.appendChild(numberNode);
    trNode.appendChild(dateTd);

    tableElement = document.querySelector('#taula-dades tbody');
    tableElement.appendChild(trNode);
  });
}

document.addEventListener('DOMContentLoaded',onExecute);