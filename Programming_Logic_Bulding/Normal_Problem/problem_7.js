// take 3 number and print the largest number
const largestNum = (num1,num2,num3) =>{
    if (num1 > num2){
        console.log(`${num1} is Largest`);   
    }
    else if (num2 > num3){
         console.log(`${num2} is Largest`); 
    }
    else{
         console.log(`${num3} is Largest`); 
    }
}

largestNum(4747,96,71)