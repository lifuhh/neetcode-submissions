class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {

        const sortedNums = nums.sort((a,b) => a-b)
        const res = []

        for(let i = 0; i < nums.length; i++ ){
            const curVal = sortedNums[i]

            if(curVal > 0) break
            if(i > 0 && curVal === sortedNums[i-1]) continue  

            let start = i+1
            let end = nums.length-1

            while(start < end){
                const startVal = sortedNums[start]
                const endVal = sortedNums[end]
                const curSum = startVal + endVal

                if(curVal + curSum < 0){
                    start += 1
                    continue
                }else if(curVal + curSum > 0){
                    end -= 1
                    continue
                }else if(curVal + curSum === 0){
                    const triplets = [curVal, startVal, endVal]
                    res.push(triplets)
                    start += 1
                    while(start < end && sortedNums[start] === sortedNums[start-1]){
    start++;
}
                }
            }
        }

        return res

    }
}
