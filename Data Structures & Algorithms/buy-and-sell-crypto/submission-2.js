class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        let maxP = 0;
        let prevLow = 200;

        for (const p of prices){
            if(p > prevLow){
                maxP = Math.max(p-prevLow, maxP);
                continue;
            }

            if(p < prevLow){
                prevLow = p;
                continue;
            }
        }

        return maxP;

    }
}
