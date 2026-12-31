class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {

    let l = 0
    let r = nums.length - 1

    while(r >= l){

        const m = Math.floor((l+r) / 2)
        const mVal = nums[m]

        if(mVal === target) return m;

        //left is sorted
        if(mVal >= nums[l]){
            if(target > mVal || target < nums[l]){
                l = m+1
            }else{
                r = m-1
            }
        }else{ // right is sorted
            if(target > nums[r] || target < mVal){
                r = m-1
            }else{
                l = m+1
            }
        }
    }

    return -1


    }
}
