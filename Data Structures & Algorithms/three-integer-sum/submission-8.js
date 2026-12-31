class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {

        const sortedArr = nums.sort((a,b) => a - b);
        const tbr = [];

        for(let i = 0; i < nums.length; i++){
            const curVal = sortedArr[i];
            if(curVal > 0) break;
            if(i > 0 && nums[i] === nums[i-1]) continue;

            const reqDiff = 0 - curVal;

            let start = i+1;
            let end = nums.length - 1;

            while(end > start){
                const twoSum = sortedArr[start] + sortedArr[end];
                
                if(twoSum < reqDiff){
                    start++;
                    continue;
                }else if(twoSum > reqDiff){
                    end--;
                    continue;
                }else{
                    const curTriplets = [sortedArr[i],sortedArr[start],sortedArr[end]];
                    tbr.push(curTriplets);
                    start++;
                    end--;
                    while(start < end && sortedArr[start] === sortedArr[start-1]){
                        start++;
                    }
                }
            }

        }

        return tbr;

    }
}
