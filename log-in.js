document.addEventListener("DOMContentLoaded", function () {
        const loginButton = document.getElementById("loginn");

        loginButton.addEventListener("click", function () {
            const usuario = document.querySelector('input[name="usuario"]').value;
            const contraseña = document.querySelector('input[name="contraseña"]').value;

            alert(`Usuario: ${usuario}\nContraseña: ${contraseña}`);
        });
    });
