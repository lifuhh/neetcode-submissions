class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {

        if(nums.length === 1) return nums[0]

        nums.sort((a,b)=>a-b)

        let anchor = nums[0]
        let count = 1

        for(let i = 1; i < nums.length; i++){
            const curNum = nums[i]
            console.log("Cur: " + curNum)

            if(count === 0){
                anchor = curNum
                count += 1
                continue
            }

            if(curNum === anchor){
                //* this number appeared twice
                count = 0
            }else{
                return anchor
            }
        }

        return anchor
    }
}
