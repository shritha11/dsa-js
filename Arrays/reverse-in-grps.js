function reverseInGroups(arr, k) {
    for (let start = 0; start < arr.length; start +=k ) {
        let left = start;
        let right = Math.min(start + k - 1, arr.length - 1); //this is added coz if the array is left out with elements more or less than the k value then for the last set index is will be increased by 1 which wont be present in the array so if arr(8,7) we take 7 the last index thats why Math.min
        while (left < right) {
            [arr[left], arr[right]] = [arr[right], arr[left]];
            left ++;
            right --;
        }
    }
    return arr;
}

console.log(reverseInGroups([1,2,3,4,5,6,7,8],3));
console.log(reverseInGroups([10,20,30,40,50],2));