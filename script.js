
function validar() {
    let edad = parseInt(document.getElementById('edad').value);
    let promedio1 = parseInt(document.getElementById('promedio1').value);
    let promedio2 = parseInt(document.getElementById('promedio2').value);
    let aprobados = parseInt(document.getElementById('aprobados').value);
    let campamento = document.getElementById('campamento').checked;

    devolucion.innerHTML = (edad >= 14 && edad <= 17 && promedio1 >= 8 && promedio2 >= 8 && aprobados == 3 && campamento ? 'Su solicitud ha sido APROBADA' : 'Su solicitud ha sido DENEGADA')
    console.log(edad)
    console.log(promedio1)
    console.log(promedio2)
    console.log(aprobados)
    console.log(campamento)

}