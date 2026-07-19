function reverse(arr,left,right) {
    while(left < right) {
        [arr[left],arr[right]] = [arr[right],arr[left]];
        left++;
        right--;
    }
}

function rotateArray(arr, k) {
    let n = arr.length;

    k = k % n;
    reverse(arr, 0, n-1);
    reverse(arr, 0, k-1);
    reverse(arr, k, n-1);
    return arr;
}

console.log(rotateArray([1,2,3,4,5], 2));