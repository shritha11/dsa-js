function generateSubArrays(arr) {
    for (let start = 0; start < arr.length; start++) {
        for (let end = start; end < arr.length; end++) {
            console.log(arr.slice(start, end + 1));
        }
    }
}

generateSubArrays([1,2,3,4]);