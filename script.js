function cambiarDisposicion() {
    let contenedor = document.getElementById("contenido-libro");
    if (contenedor.classList.contains("columnas")) {
        contenedor.classList.remove("columnas");
        contenedor.classList.add("filas");
    } else {
        contenedor.classList.remove("filas");
        contenedor.classList.add("columnas");
    }
}

function cambiarTitulo() {
    let titulo = document.getElementById("main-title");
    titulo.textContent = "Nuevo título: Cambiando el titulo con js :)";
}

function cambiarColorDescripcion() {
    let subtitulo = document.getElementById("subtitulo");
    let parrafos = document.querySelectorAll(".texto-descripcion");

    if (subtitulo.style.color === "red") {
        subtitulo.style.color = "black";
        parrafos.forEach(p => {
            p.style.color = "black";
            p.style.fontFamily = "Arial, sans-serif";
        });
    } else {
        subtitulo.style.color = "red";
        parrafos.forEach(p => {
            p.style.color = "blue";
            p.style.fontFamily = "'Courier New', monospace";
        });
    }
}

function agregarImagen() {
    let contenedor = document.getElementById("contenedor-imagen");
    if (!document.getElementById("imagen-libro")) {
        let img = document.createElement("img");
        img.id = "imagen-libro";
        img.src = "https://m.media-amazon.com/images/I/41uPjEenkFL._SX379_BO1,204,203,200_.jpg"; 
        img.alt = "Portada del libro";
        contenedor.appendChild(img);
    }
}
