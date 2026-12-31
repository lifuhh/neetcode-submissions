class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        const seen = new Set()

        for (const val of nums){
            if(!seen.has(val)){
                seen.add(val)
            }else{
                return true
            }
        }

        return false

    }
}
