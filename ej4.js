const nuevoDiv = document.createElement("div");
nuevoDiv.textContent = "Nuevo Div";

const divOriginal = document.querySelector("div");

divOriginal.parentNode.replaceChild(nuevoDiv, divOriginal);

console.log("El div original fue reemplazado por:", nuevoDiv.textContent);
