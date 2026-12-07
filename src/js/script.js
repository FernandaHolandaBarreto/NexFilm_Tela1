const listaBanners = document.querySelector(".lista-banners");

let pressionado = false;
let inicioX;
let posicaoInicial;

listaBanners.addEventListener("mousedown", (evento) => {
    pressionado = true;
    inicioX = evento.pageX;
    posicaoInicial = listaBanners.scrollLeft;
    listaBanners.style.cursor = "grabbing";
});

listaBanners.addEventListener("mouseup", () => {
    pressionado = false;
    listaBanners.style.cursor = "grab";
});

listaBanners.addEventListener("mouseleave", () => {
    pressionado = false;
    listaBanners.style.cursor = "grab";
});

listaBanners.addEventListener("mousemove", (evento) => {
    if (!pressionado) return;

    const distancia = evento.pageX - inicioX;

    listaBanners.scrollLeft = posicaoInicial - distancia;
});

// Rolar os banners usando a rodinha do mouse
listaBanners.addEventListener("wheel", (evento) => {

    evento.preventDefault();

    listaBanners.scrollLeft += evento.deltaY;

});

// CARDS EM ALTA JS

const carrosseis = document.querySelectorAll(".lista-banners, .lista-filmes");

carrosseis.forEach((carrossel) => {
    let pressionado = false;
    let inicioX;
    let posicaoInicial;

    carrossel.addEventListener("mousedown", (evento) => {
        pressionado = true;
        inicioX = evento.pageX;
        posicaoInicial = carrossel.scrollLeft;
        carrossel.style.cursor = "grabbing";
    });

    carrossel.addEventListener("mouseup", () => {
        pressionado = false;
        carrossel.style.cursor = "grab";
    });

    carrossel.addEventListener("mouseleave", () => {
        pressionado = false;
        carrossel.style.cursor = "grab";
    });

    carrossel.addEventListener("mousemove", (evento) => {
        if (!pressionado) return;
        evento.preventDefault(); // Evita selecionar imagens ou textos enquanto arrasta

        const distancia = evento.pageX - inicioX;
        carrossel.scrollLeft = posicaoInicial - distancia;
    });

    // Rolar usando a rodinha do mouse
    carrossel.addEventListener("wheel", (evento) => {
        evento.preventDefault();
        carrossel.scrollLeft += evento.deltaY;
    });
});