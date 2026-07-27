function isPangram(str) {
    str = str.toLowerCase();
    let letters = new Set(); //SET data structure is used here coz SET only takes unique values not duplicates
    for (let i=0; i < str.length; i++) {
        let ch = str[i];
        if (ch>= "a" && ch<= "z") {
            letters.add(ch);
        }
    }

    return letters.size === 26;
}

console.log(isPangram("The quick brown for jumps over the lazy dog")); //output- true
console.log(isPangram("Hello World")); // output - false

//PANGRAM is used to check whether in a sentence if all the letters from A to Z are present if they are present then it returns true else false