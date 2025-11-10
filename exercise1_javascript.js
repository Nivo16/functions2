function multiply(a, b, c) {
    return a * b * c;
}

console.log(multiply(5,4,6))

function convertToSeconds(minutes) {
    return minutes * 60
}
console.log(convertToSeconds(1))

function farenheitToCelcius(f) {
    return (f - 32) * 5 / 9;
}
console.log(farenheitToCelcius(5))

function stringrev(string) {
   return string.split('').reverse().join('');
}
console.log(stringrev("NivoDee"));

function vowelcount(text){
    vowels = ["a", "e", "i", "o", "u"]
    foundvowels = []
    text = text.toString().toLowerCase()
    for (let char of text) {
        if (vowels.includes(char)) {
            foundvowels.push(char)
        }
    }
     return foundvowels.length;   
}
console.log(vowelcount("NivoDee"))

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i == 0) return false;
    }
    return true;
}
console.log(isPrime(2));
console.log(isPrime(8)); 
console.log(isPrime(4)); 
console.log(isPrime(5)); 

