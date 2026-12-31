class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {

        nums.sort((a,b) => a - b)


        const result = []


        function helper(i, arr, curSum){

            if(curSum === target){
                result.push([...arr])
                return
            }

            if(curSum > target){
                return
            }

            for(let j = i; j < nums.length; j++){
                const curVal = nums[j]
                if (curSum + curVal > target) break;
                arr.push(curVal);
                helper(j, arr, curSum + curVal)
                arr.pop()
            }



        }

        helper(0, [], 0)

        return result


    }
}
