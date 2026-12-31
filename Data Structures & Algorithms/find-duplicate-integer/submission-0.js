class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {

    let tortoise = 0
    let hare = 0

    while(true){
        tortoise = nums[tortoise]
        hare = nums[nums[hare]]

        if(tortoise === hare){
            break;
        }
    }

    let newStart = 0

    while(true){
        newStart = nums[newStart]
        tortoise = nums[tortoise]

        if(newStart === tortoise){
            return tortoise
        }
    }

    }
}
