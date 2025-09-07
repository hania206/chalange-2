//1
const calcAverage = (score1,score2,score3)=>(score1+score2+score3)/3
//2
const avergeDolphins=calcAverage(44,23,71)
const avergeKoales=calcAverage(65,54,49)
console.log(avergeDolphins)
console.log(avergeKoales)
//3
 function checkWinner(avergeDolphins,avergeKoales){
    if(avergeDolphins>=avergeKoales*2){
        console.log(`the winner is the dolphines(${avergeDolphins}.vs ${avergeKoales})` )
    }else if(avergeKoales>=avergeDolphins*2){
        console.log(`the winner is the koales(${avergeKoales}.vs ${avergeDolphins})`)
    }else{
        console.log("no team win")
    }

 }
 //4
checkWinner(avergeDolphins,avergeKoales)

//data2

 const avergeDolphins1=calcAverge(85,54,41);
 const avergeKoales1=calcAverge(23,34,27);
 checkWinner(avergeDolphins1,avergeKoales1);