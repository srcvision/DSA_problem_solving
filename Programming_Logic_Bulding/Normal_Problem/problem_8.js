// take a temparature value and print "Cold","warm" or  "hot" using range conditions
const temparature = (tem) =>{
    if (tem <= 15){
        console.log("Cold");
    }
    else if (tem >= 16 && tem<= 30){
        console.log("Warm");
    }
    else{
        console.log("Hot");   
    }

}

temparature(255)