function maxProfit(arr) {
    let profit = 0;
    for (let i = 0; i < prices.length - 1; i++) {
        if (prices[i+1] > prices[i]) {
            profit += prices[i+1] - prices[i];
        }
    }

    return profit;
}

console.log(maxProfit([7,1,5,3,6,4]));
console.log(maxProfit([7,5,3,1]));