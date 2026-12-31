class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {

        let startId = 0;
        let endId = numbers.length - 1;

        let firstNum = numbers[startId];
        let secondNum = numbers[endId];

        let curSum = firstNum + secondNum;

        while (curSum !== target){
            if(curSum < target){
                startId += 1;
                firstNum = numbers[startId];
                curSum = firstNum + secondNum;
            }

            if(curSum > target){
                endId -= 1;
                secondNum = numbers[endId];
                curSum = firstNum + secondNum;
            }
        }

        return [startId+1, endId+1];

    }
}
