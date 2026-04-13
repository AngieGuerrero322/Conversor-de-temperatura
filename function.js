const btn = document.getElementById('convertbtn')
const btnf = document.getElementById('convertbtnf')
const resultado = document.getElementById('Resultado')
const imagen = document.getElementById('imagenTemp')


btn.addEventListener('click', () =>{
    let celcious = parseFloat(document.getElementById('Celcius').value);
    if (isNaN(celcious)) {
       resultado.textContent = "Por favor, ingresa un numero valido.";
    } else {
        let farenheit = (celcious * 9/5) + 32;
        let kelvin = celcious + 273.15;
        resultado.textContent = `La temperatura en Farenheit es: ${farenheit.toFixed(2)} °F y en Kelvin es: ${kelvin.toFixed(2)} K.`;
        if (celcious < 0) {
            imagen.src = 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png';
        } else if (celcious >= 0 && celcious < 15) {
            imagen.src = 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png';
        }
    }
}); 

