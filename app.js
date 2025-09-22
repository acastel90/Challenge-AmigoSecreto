// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombreAmigos = [];
let amigos = document.getElementById ("amigo");
let listaDeAmigosEnLaPagina = document.getElementById("listaAmigos");
//función que agrega amigos a la lista
function agregarAmigo() {
    let nombreNuevo = amigos.nodeValue
    if (nombreNuevo !="") {
        //añade nombre a aaray
        nombreAmigos.push(nombreNuevo);
        let nuevoElementoNombre = document.createElement("li");
        nuevoElementoNombre.textContent = nombreNuevo;
        listaDeAmigosEnLaPagina.appendChild(nuevoElementoNombre);
        limpiarCaja();
    } else {
        alert("Por favor escribe nombre válido")
    }
    return;
    }
    //función limpia la caja
    function limpiarCaja() {
        document.getElementById("amigo").value = "";
        return
    }


    function sortearAmigo() {
        //verificar condición correcta: cantidad de amigos en el array
        if (nombreAmigos.length > 0) {
            //si hay al menos un amigo se efectúa sorteo
            let indiceAmigo = Math.floor(Math.random() * nombreAmigos.length);
            let amigoSecreto = nombreAmigos[indiceAmigo];
            document.getElementById("ganador").innerText = ´Tu amigo/a secreto es: ${amigoSecreto}´;
        } else {
            //si no hay amigo, longitud es cero, se muestra mensaje de error
            document.getElementById("ganador").innerText = "Agrega amigos para ppoder sortear";
        }
    }
    //esta función reinicia el juego
    function reiniciarJuego() {
        listaDeAmigosEnLaPagina.innerHTML = "";
        document.getElementById("ganador").innerText = "";
        reiniciarArray();
        return;
    }  
    //función que vuelve a cero el array
    function reiniciarArray () {
        nombreAmigos.splice(0,nombreAmigos.length); //reinicia el array
    } 

        
    
