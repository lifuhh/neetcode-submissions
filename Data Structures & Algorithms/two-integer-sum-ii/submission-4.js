class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {

        let first = 0
        let second = numbers.length - 1

        let curSum = numbers[first] + numbers[second]

        while(curSum !== target){

            if(curSum < target){
                first++
                curSum = numbers[first] + numbers[second]
            }else if(curSum > target){
                second--
                curSum = numbers[first] + numbers[second]
            }
            
            if(curSum === target){
                return [first+1, second+1]
            }
        }

        return [first+1, second+1]

    }
}
