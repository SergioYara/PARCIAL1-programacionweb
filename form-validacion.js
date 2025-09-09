
    window.onload = function () {
        var botonRegistrar = document.getElementById("b-registrar");



//-----------parte-creacion-funcion---------


        botonRegistrar.onclick = function () {
            var nombre = document.getElementsByName("nombre")[0].value;
            var apellido = document.getElementsByName("apellido")[0].value;
            var email = document.getElementsByName("email")[0].value;
            var celular = document.getElementsByName("celular")[0].value;
            var nacimiento = document.getElementsByName("date")[0].value;
            var estrato = document.getElementsByName("estrato")[0].value;
            var grupo = document.getElementsByName("gruposanguineo")[0].value;
            var genero = document.querySelector('input[name="genero"]:checked');

            var actividadesSeleccionadas = document.querySelectorAll('input[name="actividades"]:checked');
            var actividades = [];
            for (var i = 0; i < actividadesSeleccionadas.length; i++) {
                actividades.push(actividadesSeleccionadas[i].value);
            }



            
//------validacionessss----


            var soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,}$/;
            var correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            var celularValido = /^\d{7,10}$/;

            if (!soloLetras.test(nombre)) {
                alert("Coloca bien el nombre - solo letrass");
                return;
            }

            if (!soloLetras.test(apellido)) {
                alert("Coloca bien el nombre - solo letrass");
                return;
            }

            if (!correoValido.test(email)) {
                alert("No esta bien colocado el correo");
                return;
            }

            if (!celularValido.test(celular)) {
                alert("Coloca bien el celular - solo numeros - min: 7 - max: 10");
                return;
            }

            if (!nacimiento || !estrato || !grupo || !genero) {
                alert("No has terminado de competar los campos");
                return;
            }

//-------------mostraselo al usuario----------


            var mensaje = "Datos del formulario:\n\n";
            mensaje += "Nombre: " + nombre + "\n";
            mensaje += "Apellido: " + apellido + "\n";
            mensaje += "Email: " + email + "\n";
            mensaje += "Celular: " + celular + "\n";
            mensaje += "Fecha de nacimiento: " + nacimiento + "\n";
            mensaje += "Estrato: " + estrato + "\n";
            mensaje += "Grupo sanguíneo: " + grupo + "\n";
            mensaje += "Género: " + genero.value + "\n";
            mensaje += "Actividades favoritas: " + (actividades.length > 0 ? actividades.join(", ") : "Ninguna") + "\n";
        

            alert(mensaje);
        };
    };
