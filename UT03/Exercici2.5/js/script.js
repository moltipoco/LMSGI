
const onExecute = () => {
  const nodeList = document.querySelectorAll('#llista-dom li');
  for (let i = 0; i < nodeList.length; i++) {
    const node = nodeList[i];
    node.addEventListener('click', (e) => {
      e.preventDefault();
      console.log(e.target.textContent);
    })
  }
}

document.addEventListener('DOMContentLoaded',onExecute);