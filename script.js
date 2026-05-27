
function validar() {
    let nombre = document.getElementById('nombre').value
    let edad = parseInt(document.getElementById('edad').value);
    let promedio1 = parseInt(document.getElementById('promedio1').value);
    let promedio2 = parseInt(document.getElementById('promedio2').value);
    let aprobados = parseInt(document.getElementById('aprobados').value);
    let campamento = document.getElementById('campamento').checked;

    if (isNaN(nombre) || isNaN(edad) || isNaN(promedio1) || isNaN(promedio2) || isNaN(aprobados)) {
        devolucion.style.color = 'red';
        devolucion.innerHTML = 'Los datos estan incompletos';
    }
    else {
        if (edad >= 14 && edad <= 17 && promedio1 >= 8 && promedio2 >= 8 && aprobados == 3 && campamento) {
            devolucion.innerHTML = 'El alumno cumple con los requisitos para realizar el viaje';
            devolucion.style.color = 'green';
            razon.innerHTML = ''
        }
        else {
            razon.innerHTML = ''
            devolucion.style.color = 'red';
            razon.style.color = 'red'
            devolucion.innerHTML = 'El alumno NO cumple con los requisitos para realizar el viaje';
            if (edad < 14 || edad > 17) {
                razon.innerHTML += 'No tiene la edad permitida <br>'
            }
            if (promedio1 < 8 || promedio2 < 8) {
                razon.innerHTML += 'No alcanzó los objetivos de 1er o 2do año <br> '
            }
            if (aprobados != 3) {
                razon.innerHTML += 'No aprobó ambos temas <br> '
            }
            if (!campamento) {
                razon.innerHTML += 'No quiere realizar el campamento <br> '
            }
        }

    }

    console.log(edad)
    console.log(promedio1)
    console.log(promedio2)
    console.log(aprobados)
    console.log(campamento)

}