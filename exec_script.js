function calcularvolumeGar(raio, alturaCil ){
    
    return Math.PI * raio * raio * alturaCil
}

function calcularVolumeBar(altura, diametroM, diametroMen){

    return [(Math.PI * altura) / 12 ] * (2 * (diametroM ** 2) + (diametroMen ** 2))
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

    let altura = 4, diametroM = 2, diametroMen = 1 
    let alturaCil = 2, raio = 9

    let opcao = 'garrafa'

    if(opcao === 'barril'){

        let volBarril = calcularVolumeBar(altura, diametroM, diametroMen)
        let custoBarril = verCustoBarril(volBarril, precoBarril)
        
        console.log(`O volume do barril será de: ${volBarril.toFixed(2)}m³`)
        console.log(`Já o custo do barril será de R$${custoBarril.toFixed(2)}`)

    }else if(opcao === 'garrafa'){

        let volGarrafa = calcularvolumeGar(raio, alturaCil)
        let custoGarrafa = verCustoGarrafa(volGarrafa, precoGarrafa)

        console.log(`O volume da garrafa será de: ${volGarrafa.toFixed(2)}m³`)
        console.log(`Já o custo da garrafa será de R$${custoGarrafa.toFixed(2)}`)

    }else{
        console.log(`Opção errada! Tente novamente.`)
    }
}

principal()