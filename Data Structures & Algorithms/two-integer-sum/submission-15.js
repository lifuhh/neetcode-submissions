class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        const numsArr = []
        
        for (let i = 0; i < nums.length; i++){
            numsArr.push([nums[i], i])
        }

        numsArr.sort((a,b) => a[0] - b[0])

        let i = 0, j = nums.length - 1

        while(i < j){
            let curSum = numsArr[i][0] + numsArr[j][0]
            if(curSum === target){
                return [numsArr[i][1],numsArr[j][1]]
            }else if(curSum < target){
                i++
            }else{
                j--
            }
        }

        return []


    }
}
