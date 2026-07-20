function sameString(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }

    for (let i = 0; i < str1.length; i++) {
        if (str1[i] !== str2[i]) {
            return false;
        }
    }

    return true;
}

console.log(sameString("hello", "hello"));
console.log(sameString("Hello", "hello"));
console.log(sameString("cat", "cats"));