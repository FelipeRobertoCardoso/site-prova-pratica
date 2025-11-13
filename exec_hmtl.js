
let resposta = document.getElementById('resposta')


function calcularvolumeGar(raio, alturaCil ){
    
    return Math.PI * raio * raio * alturaCil
}

function calcularVolumeBar(altura, diametroMaior, diametroMen){

    return [(Math.PI * altura) / 12 ] * (2 * (diametroMaior ** 2) + (diametroMen ** 2))
}

function verCustoGarrafa(volGarrafa, precoGarrafa){

    return volGarrafa * precoGarrafa
}

function verCustoBarril(volBarril, precoBarril){

    return volBarril * precoBarril
}


function principal(){

    let precoBarril = 20000
    let precoGarrafa = 0.02

    let altura = Number(document.getElementById('altura').value)
    let diametroMaior = Number(document.getElementById('diametroMaior').value)
    let diametroMen = Number(document.getElementById('diametro').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)
    let raio = Number(document.getElementById('raio').value)

    let opcao = document.getElementById('opcao').value

    resposta.innerHTML = ``

    if(opcao === 'Barril'){

        let volBarril = calcularVolumeBar(altura, diametroMaior, diametroMen)
        let custoBarril = verCustoBarril(volBarril, precoBarril)
        
        console.log(`O volume do barril será de: ${volBarril.toFixed(2)}m³`)
        console.log(`Já o custo do barril será de R$${custoBarril.toFixed(2)}`)

        resposta.innerHTML += `O volume do barril será de: ${volBarril.toFixed(2)}m³ <br>`
        resposta.innerHTML += `Já o custo do barril será de R$${custoBarril.toFixed(2)} <br>`

    }else if(opcao === 'Garrafa'){

        let volGarrafa = calcularvolumeGar(raio, alturaCil)
        let custoGarrafa = verCustoGarrafa(volGarrafa, precoGarrafa)

        console.log(`O volume da garrafa será de: ${volGarrafa.toFixed(2)}m³`)
        console.log(`Já o custo da garrafa será de R$${custoGarrafa.toFixed(2)}`)

        resposta.innerHTML += `O volume da garrafa será de: ${volGarrafa.toFixed(2)}m³ <br>`
        resposta.innerHTML += `Já o custo da garrafa será de R$${custoGarrafa.toFixed(2)} <br>`

    }else{
        console.log(`Opção errada! Tente novamente.`)

        resposta.innerHTML += `Opção errada! Tente novamente.`
    }
}
