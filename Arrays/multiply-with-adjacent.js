function multiplyAdjacent(arr) {
    let result = [];

    for(let i=0; i<arr.length; i++) {
        result.push(arr[i]*arr[i+1]);
    }
    return result;
}

console.log(multiplyAdjacent([2,3,4,5]));
console.log(multiplyAdjacent([4,7,8,9]));