function removeOccurrences(str, ch) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] !== ch) {
            result += str[i];
        }
    }

    return result;
}

console.log(removeOccurrences("mango", "a"));
console.log(removeOccurrences("banana", "a"));