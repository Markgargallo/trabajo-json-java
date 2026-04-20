const contenedor = document.querySelector('.noticias');

async function obtenerDatos() {
    const respuesta = await fetch('noticias.json');
    const datos = await respuesta.json();

    ponerNoticias(datos);
    crearBoton();
}

function ponerNoticias(noticias) {
    noticias.forEach(noticia => {
        const articulo = document.createElement('article');

        if (noticia.importante === true) {
            articulo.classList.add('es-importante');
        }

        articulo.innerHTML = `
            <header>
                <h3>${noticia.titulo}</h3>
                <p class="fecha">${noticia.fecha}</p>
            </header>
            <p>${noticia.contenido}</p>
            <footer>
                <p>Categoría: ${noticia.categoria}</p>
            </footer>`;

        contenedor.appendChild(articulo);
    });
}

function crearBoton() {
    const boton = document.createElement('button');
    boton.textContent = 'Destacar Noticias Importantes';

    contenedor.prepend(boton);

    boton.addEventListener('click', () => {
        const importantes = document.querySelectorAll('.es-importante');

        importantes.forEach(art => {
            art.classList.toggle('noticia-destacada');
        });
    });
}

obtenerDatos();