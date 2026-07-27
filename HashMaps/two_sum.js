function twoSum(arr, target) {
    let map = {};

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        let compliment = target - num;
        if (map[compliment] !== undefined) { //instead of undefined if we just write map[compliment] then if its if (0) then it will consider it as false in js so thats why we wrote undefined
            return [map[complement], i];
        }
        map[num] = i;
    }
    return [];
}

console.log(twoSum([1,12,3,5,7]), 8);