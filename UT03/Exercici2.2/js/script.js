const onExecute = () => {
  document.getElementById('add').addEventListener('click', (e) => {
    e.preventDefault();
    let newText = prompt('Enter new text','');
    if ((newText !== null) && (newText.trim().length > 0)) {
      newText = newText.trim();
      ulElement = document.getElementById('llista-dom');
      nodeText = document.createTextNode(newText);
      nodeli= document.createElement('li');
      nodeli.appendChild(nodeText);
      ulElement.appendChild(nodeli);
    } else {
      alert('Entrada no vàlida');
    }
  });
  document.getElementById('removeAll').addEventListener('click', (e) => {
    e.preventDefault();
    //document.getElementById('llista-dom').innerHTML = ''; //usando innerHTML
    //usando nodelist
    node = document.getElementById('llista-dom');
    while (node.hasChildNodes()) {
      node.removeChild(node.firstChild);
    }
  });
}

document.addEventListener('DOMContentLoaded',onExecute);