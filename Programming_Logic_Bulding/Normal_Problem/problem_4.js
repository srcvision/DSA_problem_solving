// check if a number is divisble by both 5 and 3
const bothDivisible = (num) =>{
    if (num % 5 === 0 && num % 3 === 0){
        console.log("The number is divisible by 5 and 3");
    }
    else{
        console.log("The number is not divisible by 5 and 3 !!!"); 
    }
}

bothDivisible(15)