
const divInfo = document.getElementById("info");
console.log("Contenido del div:", divInfo.textContent);


const detalle = document.querySelector(".detalle");
detalle.textContent = "Detalle modificado";

const parrafos = document.querySelectorAll("p");
parrafos.forEach(p => {
  p.style.backgroundColor = "lightblue";
});
