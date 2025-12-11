import {stockMarket} from "../data/data.js"


export function searchStock(identifier){
    const result = stockMarket.stocks.filter((stok) => stok.name === identifier)
    if(result.length === 0){
        console.log(` cnot find a stok name : ${identifier}`)
    }
    return result
}
// let a = searchStock("BrightFuture Academygjhgjhgjg")
// console.log(a)



export function filterStocksByPrice(givenPrice, above){
    const givenPriceint = Number(givenPrice)
    if(Number.isInteger(givenPriceint) === false){
        console.log("didnot got enomber")
        return []
    }
    if(above === true){
        const resultabove = stockMarket.stocks.filter((stok) => stok.currentPrice < givenPriceint)
        if(resultabove.length === 0){
        console.log(` cnot find a stok above : ${givenPriceint}`)
    }
        return resultabove 
    }else{
        const resultbelo = stockMarket.stocks.filter((stok) => stok.currentPrice > givenPriceint)
        if(resultbelo.length === 0){
        console.log(` cnot find a stok belo : ${givenPriceint}`)
    }
        return resultabove
    }
}


