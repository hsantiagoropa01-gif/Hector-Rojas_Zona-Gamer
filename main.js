// ARRAY QUE GUARDA LOS PRODUCTOS DEL CARRITO
let carrito = [];

// VARIABLE QUE GUARDA EL TOTAL DE LA COMPRA
let total = 0;

// OBJETO QUE GUARDA EL STOCK DE CADA PRODUCTO
const stockProductos = {

    "Laptop Gamer": 3,

    "Audifonos Bluetooth": 5,

    "Smartphone": 4,

    "Teclado Gamer": 6,

    "Mouse Gamer": 8,

    "Monitor Gamer": 2,

    "Silla Gamer": 2,

    "PC Gamer RGB": 1
};

// FUNCION PARA IR A LA PAGINA DE REGISTRO
function irRegistro() {

    window.location.href = "registro.html";
}

// FUNCION PARA VOLVER AL LOGIN
function volverLogin() {

    window.location.href = "login.html";
}

// FUNCION PARA REGISTRAR USUARIOS
function registrarUsuario() {

    // OBTENER DATOS DEL INPUT
    const nuevoUsuario = document.getElementById("nuevoUsuario").value;

    const nuevoPassword = document.getElementById("nuevoPassword").value;

    // VALIDAR CAMPOS VACIOS
    if (nuevoUsuario === "" || nuevoPassword === "") {

        alert("Complete todos los campos");

        return;
    }

    // OBTENER USUARIOS GUARDADOS
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // VERIFICAR SI EL USUARIO YA EXISTE
    let existe = usuarios.find(function (user) {

        return user.usuario === nuevoUsuario;
    });

    // MENSAJE SI EL USUARIO EXISTE
    if (existe) {

        alert("El usuario ya existe");

        return;
    }

    // AGREGAR NUEVO USUARIO
    usuarios.push({

        usuario: nuevoUsuario,

        password: nuevoPassword
    });

    // GUARDAR USUARIOS EN EL NAVEGADOR
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // MENSAJE DE EXITO
    alert("Usuario registrado correctamente");

    // REDIRECCIONAR AL LOGIN
    window.location.href = "login.html";

}

// FUNCION PARA INICIAR SESION
function iniciarSesion() {

    // OBTENER DATOS DEL LOGIN
    const usuario = document.getElementById("usuario").value;

    const password = document.getElementById("password").value;


    // OBTENER USUARIOS GUARDADOS
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];


    // BUSCAR USUARIO Y CONTRASEÑA
    let usuarioEncontrado = usuarios.find(function (user) {

        return user.usuario === usuario && user.password === password;
    });

    // VALIDAR SI EXISTE EL USUARIO
    if (usuarioEncontrado) {

        alert("Bienvenido " + usuario);

        window.location.href = "index.html";

    } else {

        alert("Usuario o contraseña incorrectos");
    }

}

// FUNCION PARA AGREGAR PRODUCTOS AL CARRITO
function agregarCarrito(producto, precio) {

    // CONTAR CUANTOS PRODUCTOS HAY EN EL CARRITO
    let cantidad = carrito.filter(function (item) {

        return item.nombre === producto;

    }).length;

    // VALIDAR EL STOCK DISPONIBLE
    if (cantidad >= stockProductos[producto]) {

        alert("No hay más stock disponible");

        return;
    }

    // AGREGAR PRODUCTO AL CARRITO
    carrito.push({

        nombre: producto,

        precio: precio
    });

    // SUMAR AL TOTAL
    total += precio;

    // ACTUALIZAR STOCK VISUAL
    let restante = stockProductos[producto] - (cantidad + 1);

    // MOSTRAR NUEVO STOCK
    document.getElementById("stock-" + producto).textContent =

        "Stock disponible: " + restante;

    // MOSTRAR CARRITO ACTUALIZADO
    mostrarCarrito();
}

// FUNCION PARA MOSTRAR EL CARRITO
function mostrarCarrito() {

    // OBTENER LISTA HTML
    const lista = document.getElementById("lista-carrito");

    // LIMPIAR LISTA
    lista.innerHTML = "";

    // RECORRER PRODUCTOS DEL CARRITO
    carrito.forEach(function (producto, index) {

        // CREAR ELEMENTO LISTA
        const item = document.createElement("li");

        // AGREGAR CONTENIDO AL LISTA
        item.innerHTML = `

            ${producto.nombre}
            - $${producto.precio.toLocaleString()}

            <button onclick="eliminarProducto(${index})">

                Eliminar

            </button>
        `;

        // AGREGAR LI A LA LISTA
        lista.appendChild(item);

    });

    // MOSTRAR TOTAL ACTUALIZADO
    document.getElementById("total").textContent =

        "Total: $" + total.toLocaleString();

}

// FUNCION PARA ELIMINAR PRODUCTOS DEL CARRITO
function eliminarProducto(index) {

    // OBTENER NOMBRE DEL PRODUCTO
    let producto = carrito[index].nombre;

    // RESTAR PRECIO DEL TOTAL
    total -= carrito[index].precio;

    // ELIMINAR PRODUCTO DEL ARRAY
    carrito.splice(index, 1);

    // CONTAR PRODUCTOS RESTANTES
    let cantidad = carrito.filter(function (item) {

        return item.nombre === producto;

    }).length;

    // ACTUALIZAR STOCK
    let restante = stockProductos[producto] - cantidad;

    // MOSTRAR STOCK ACTUALIZADO
    document.getElementById("stock-" + producto).textContent =

        "Stock disponible: " + restante;

    // ACTUALIZAR CARRITO
    mostrarCarrito();
}

// FUNCION PARA FINALIZAR COMPRA
function comprar() {

    // VALIDAR SI EL CARRITO ESTA VACIO
    if (carrito.length === 0) {

        alert("El carrito está vacío");

        return;
    }

    // MENSAJE DE COMPRA EXITOSA
    alert(

        "Compra realizada correctamente\n\n" +

        "Total pagado: $" + total.toLocaleString()
    );

    // LIMPIAR CARRITO
    carrito = [];

    // REINICIAR TOTAL
    total = 0;

    // ACTUALIZAR CARRITO
    mostrarCarrito();
}

// FUNCION PARA CERRAR SESION
function cerrarSesion() {

    // MENSAJE DE CIERRE
    alert("Sesión cerrada correctamente");


    // REDIRECCIONAR AL LOGIN
    window.location.href = "login.html";

}