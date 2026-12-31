class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        const res = {};
        const tbr = [];

        for(const num of nums) {
            if(!res[num]){
                res[num] = 0;
            }
            res[num] += 1;

            const curNumTally = res[num]

            if(!tbr.includes(num)){
                if(tbr.length < k){
                    tbr.push(num);
                }else if(tbr.length == k){
                    for(const id in tbr){
                        const checkingVal = tbr[id]
                        const checkingValTally = res[checkingVal]

                        if (curNumTally > checkingValTally){
                            tbr[id] = num;
                            break;
                        }
                    }
                }
            }
        }

        return tbr


    }
}
