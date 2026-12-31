class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        const numSet = new Set(nums);
        let longest = 0;

        for (const val of nums){

            if(!numSet.has(val-1)){
                let curLength = 0;

                while(numSet.has(val+curLength)){
                    curLength += 1;
                }
                
                longest = Math.max(curLength, longest)
            }
        }

        return longest;

    }
}
