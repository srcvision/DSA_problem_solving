// 1. Take a number and check whether it's positive, negative or zero

const isConditionTrueOrNot = (num) => {
    if (num === 0) {
        console.log("Zero")
    }
    else {
        if (num > 0) {
            console.log("Positive")
        }
        else {
            console.log("Negative")
        }
    }
}

const num = -12
isConditionTrueOrNot(num)