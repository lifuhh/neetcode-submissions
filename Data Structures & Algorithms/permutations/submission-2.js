class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {


        const result = []

        // nums.sort((a,b) => a-b)

        function backtracking(id, curSet, arr) {
            if(arr.length === nums.length){
                result.push([...arr])
                return
            }

            for(let i = 0; i < nums.length; i++){
                const curVal = nums[i]
                if(curSet.has(curVal)) continue;
                arr.push(curVal)
                curSet.add(curVal)
                backtracking(i+1,curSet, arr)
                arr.pop()
                curSet.delete(curVal)
            }

        }


        backtracking(0,new Set(),[])

        return result
    }
}
