class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {

        const result = []


        function helper(i, arr){

            if(i >= nums.length) {
                result.push([...arr])
                return
            }

            // result.push([...arr])

            const curVal = nums[i]
            arr.push(curVal)

            helper(i+1, arr)
            arr.pop()
            helper(i+1, arr)
        }

        helper(0, [])

        return result;

    }
}
