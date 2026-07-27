function charFrequency(str) {
    let freq = {};

    for (let i=0; i<str.length; i++) {
        let ch = str[i];
        if (freq[ch]) { //freq["a"] -> already exists then freq["p"]++ now , { a: 1, p: 2}
            freq[ch]++;
        } else {
            freq[ch] = 1; //if it doesnt exist then freq["a"] = 1 that is { a: 1}
        }
    }
        return freq;
}
console.log(charFrequency("Apple"));

//HASHMAPS is used here { obj }
//No. of characters repeated 

//shorter way of writing the same logic iss- freq[ch] = (freq[ch] || 0) + 1; 