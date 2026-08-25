// Check is given year is leap year or not
function leapYear(year){
     if( year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0 )){
        console.log("Leap year !!!");   
     }
    // if( year % 4 === 0 ){
    //     console.log("Leap year !!!");   
    // }
    else{
        console.log("Not a leap Year !!!!");
        
    }
}
leapYear(2021)