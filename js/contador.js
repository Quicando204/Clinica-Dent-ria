const pacienteNumber = document.getElementById('pacienteNumber')
const experienciaNumber = document.getElementById('experienciaNumber')
const satisfacaoNumber = document.getElementById('satisfacaoNumber')
let contador = 0
let contadorExperiencia = 0
let contadorsatisfacao = 0

const updateContador = setInterval(()=> {
    contador ++
    pacienteNumber.innerHTML = ` <strong> +${contador} </strong> Pacientes`
    if (contador >= 2000)
    clearInterval(updateContador)

}, 1)

const updateContador2 = setInterval(()=> {
    contadorExperiencia ++
    experienciaNumber.innerHTML = ` <strong> ${contadorExperiencia}+ </strong> Anos de experiência`
    if (contadorExperiencia >= 10)
    clearInterval(updateContador2)

}, 800)

const updateContador3 = setInterval(()=> {
    contadorsatisfacao ++
    satisfacaoNumber.innerHTML = ` <strong> ${contadorsatisfacao}% </strong> Satisfação`
    if (contadorsatisfacao >= 98)
    clearInterval(updateContador3)

}, 80)