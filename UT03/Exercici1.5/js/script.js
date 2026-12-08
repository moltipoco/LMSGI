const onExecute = () => {
  const now = new Date(/**2026,11,6,21,59,59*/);
  const hour = now.getHours();
  if (hour < 9) {
    console.log("Molt bon dia");
  } else if ((hour >= 9) && (hour < 12)) {
    console.log("Bon dia");
  } else if ((hour >= 12) && (hour < 21)) {
    console.log("Bona tarde");
  } else if (hour >= 21) {
    console.log("Bona nit");
  }
}

document.getElementById('execute-javascript').onclick=onExecute;