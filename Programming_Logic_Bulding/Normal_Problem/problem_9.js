// take a character and check if it is vowel or constant
const vowels = (text) =>{
    const v = ['a','e','i','o','u']
    let t = []
    for(const ch in v){
        if (text == v){
            t.push(ch)
        }
    }
    return t
}

vowels("saurav")