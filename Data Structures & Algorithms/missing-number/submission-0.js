class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums) {

        let res = 0
        let anchor = 0

        for(const n of nums){

            res = (n ^ anchor ^ res)
            anchor += 1
        }

        res = (anchor ^ res)
        return res

    }
}
