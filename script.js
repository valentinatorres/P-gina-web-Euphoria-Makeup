var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    loopFillGroupWithBlank:true,
    pagination : {
        el:".swiper-button-pagination",
        clickable:true,
    },

    navigation:{
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },

    breakpoints: {
        0:{
            slidesPerView:1
        },
        520:{
            slidesPerView: 2
        },
        950 : {
            slidesPerView: 3
        }
    }

});

//carrito de compras

const carrito = document.getElementById('carrito');
const elementos = document.getElementById('lista');
const elementos2 = document.getElementById('lista-2');
const lista = document.querySelector('#lista-carrito  tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const totalCarrito = document.getElementById('total-carrito');

cargarEventListeners();

function cargarEventListeners (){
    elementos.addEventListener('click', comprarElemento);
    elementos2.addEventListener('click', comprarElemento);

    carrito.addEventListener('click', eliminarElemento);

    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);

    document.addEventListener('DOMContentLoaded', () => {
        leerLocalStorage();
        actualizarTotal();


    });


}

function comprarElemento (e){
    e.preventDefault();
    if(e.target.classList.contains('agregar-carrito')){
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento);
        
    }
}

function leerDatosElemento(elemento){
    const precioTexto = elemento.querySelector('.precio').textContent;
    const precioNumero = parseInt(precioTexto.replace(/\$/g, '').replace(/\./g, ''));
    const infoElemento = {
        imagen : elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: precioNumero,
        id: elemento.querySelector('a').getAttribute('data-id')
    }


    insertarCarrito(infoElemento);
}


function insertarCarrito(elemento){

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
           <img src="${elemento.imagen}" width=100>

        </td>

        <td>
            ${elemento.titulo}
        </td>

        <td>
            ${elemento.precio.toLocaleString('es-CO')}
        </td>


        <td>
           <a href= "#" class="borrar" data-id="${elemento.id}">X</a>
        </td>
    
    `;

    lista.appendChild(row);
    guardarElementoLocalStorage(elemento);
    actualizarTotal(); 
}

function eliminarElemento(e){

    e.preventDefault();

    let elemento,
        elementoId;
 
    if (e.target.classList.contains('borrar')){

        e.target.parentElement.parentElement.remove();
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');
        elemento.remove();

    }

    eliminarElementoLocalStorage(elementoId)
    actualizarTotal(); 

  
}

function vaciarCarrito(){
    while(lista.firstChild){
        lista.removeChild(lista.firstChild);
    }

    vaciarLocalStorage();
    actualizarTotal(); 
    return false;
}


function guardarElementoLocalStorage(elemento){


    let elementos;

    elementos = obtenerelementosLocalStorage();

    elementos.push(elemento);

    localStorage.setItem('elementos', JSON.stringify(elementos));

}


function obtenerelementosLocalStorage(){
    let elementosLS;

    if(localStorage.getItem('elementos') ===null){
        elementosLS = [];

    } else {
        elementosLS = JSON.parse(localStorage.getItem('elementos'));
    }

    return elementosLS;

}

function leerLocalStorage(){

    lista.innerHTML = '';

    const elementosLS = obtenerelementosLocalStorage();

    elementosLS.forEach(function (elemento){

         const row = document.createElement('tr');
        row.innerHTML = `
          <td>
           <img src="${elemento.imagen}" width=100>

          </td>

          <td>
            ${elemento.titulo}
          </td>

           <td>
            ${elemento.precio.toLocaleString('es-CO')}
           </td>


            <td>
           <a href= "#" class="borrar" data-id="${elemento.id}">X</a>
            </td>
    
        `;
        lista.appendChild(row);
    });
}


function eliminarElementoLocalStorage(id){
    let elementosLS = obtenerelementosLocalStorage();

    elementosLS = elementosLS.filter(el => el.id !== id);
    
    localStorage.setItem('elementos',JSON.stringify(elementosLS));
}


function vaciarLocalStorage(){
    localStorage.clear();
}



function actualizarTotal(){
    const elementosLS = obtenerelementosLocalStorage();

    let total = 0;
    elementosLS.forEach(el => total += el.precio);

    const totalFormateado = total.toLocaleString('es-CO');

    totalCarrito.textContent = `Total: $${totalFormateado}`;
}