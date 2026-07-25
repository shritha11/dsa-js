function removeDuplicates(arr) {
    let i = 0;
    for (j=1; j<arr.length; j++) {
        if (arr[i] !== arr[j]) {
            arr[i+1] = arr[j];
            i++;
        }
    }
    return arr[i+1];
}

console.log(removeDuplicates([1,2,2,2,4,5,5,6]));