function moveZeroes(arr) {
    let i =0;
    for (let j = 0; j<arr.length; j++) {
        if (arr[j] !== 0) {
            arr[i] = arr[j];
            i++;
        }
    }

    while (i<arr.length) {
        arr[i] = 0;
        i++;
    }

    return arr;
}

console.log(moveZeroes([0,0,3,0,12]));