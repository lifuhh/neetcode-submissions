class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */

    minEatingSpeed(piles, h) {


        let minRate = 1
        let maxRate = Math.max(...piles)

        let bestRate = maxRate

        while(minRate <= maxRate){
            const mid = Math.floor((minRate + maxRate) / 2)

            let hoursTaken = 0

            for(const bananas of piles){
                hoursTaken += Math.ceil(bananas / mid)
            }

            if(hoursTaken <= h){
                bestRate = Math.min(mid, bestRate)
                maxRate = mid-1
            }else{
                minRate = mid+1
            }
        }

        return bestRate


        

    }
}
