function arrangeBySign(arr) {
    let positive = [];
    let negative = [];

    for (let num in arr){
        if (num>=0) {
            positive.push(num);
        } 
        else {
            negative.push(num);
        }
    }

    let result = [];

    for (let i = 0; i < positive.length; i++){
        result.push(positive[i]);
        result.push(negative[i]);
    }

    return result;
}

console.log(arrangeBySign([3,1,-2,-5,2,-4])); 
//Assuming the array is even this logic will only work if both postive and negative numbers are equal in number 