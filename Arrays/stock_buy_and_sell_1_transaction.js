function maxProfit(prices) {
    let minPrice = prices[0];
    let maxProfit = 0;

    for (let i = 1; i <prices.length; i++) {
        if (prices[i] < minPrice){
            minPrice = prices[i];
        }

        let profit = prices[i] - minPrice;

        if (profit > maxProfit) {
            maxProfit = profit;
        }
    }

    return maxProfit;
}

console.log(maxProfit([8,3,6,2,10,4]));
console.log([100, 25, 30, 1]);