import {stockMarket} from "../data/data.js"
import input from 'analiza-sync'


export function searchStock(identifier){
    const result = stockMarket.stocks.filter((stok) => stok.name === identifier)
    if(result.length === 0){
        console.log(` cnot find a stok name : ${identifier} in the market`)
    }
    return result
}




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


export function GetbayOrSele(){
    const chois = Number(input("enter 1 for bayeeng and 0 for seling : " ))
    if(Number.isInteger(chois) === false || 0 > chois || chois > 1){
        console.log("didnot got good enomber")
    }else{
        return chois 
    }
}
export function ifTherIsEnufStoks(obj){
    const emount = Number(input("hao meni do you wont to by : "))
    if(emount > obj.availableStocks){
        console.log("not einuf stoks in market")
        return false
    }else{
        return true
    }
}
export function updateAvailableStocks(bayorSel,obj,emount){
    if(bayorSel === 1){
        obj.availableStocks -= emount  
    }
    if(bayorSel === 0){
        obj.availableStocks += emount
    }
}
export function updatePrises(bayorSel,obj){
    const objKategori = stockMarket.stocks.filter((stok) => stok.category < obj.category)
    for(let i = 0;i<objKategori.length;i++){
        stockMarket.stocks[i].previousPrices.push(stockMarket.stocks[i].currentPrice)

    


    if(bayorSel === 1){
        stockMarket.stocks[i].currentPrice = stockMarket.stocks[i].currentPrice * 1.01
        obj.currentPrice += obj.previousPrices[obj.previousPrices.length - 1] * 0.05
         
    }
    if(bayorSel === 0){
        stockMarket.stocks[i].currentPrice = stockMarket.stocks[i].previousPrices[stockMarket.stocks[i].previousPrices.length - 1] - (stockMarket.stocks[i].previousPrices[obj.previousPrices.length - 1] * 1)/100
        obj.currentPrice = obj.previousPrices[obj.previousPrices.length - 1] - (obj.previousPrices[obj.previousPrices.length - 1] * 5)/100
    }
}
}
export function updateDate(){
    stockMarket.lastUpdated = new Date().toLocaleDateString()
}

export function OperateOnStock(operation, identifier){
    
    if(operation === 1){
        searchStock(identifier)

    } 
}











