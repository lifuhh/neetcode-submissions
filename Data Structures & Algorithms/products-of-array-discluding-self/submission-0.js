class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        let product = 1;
        let zeroCount = 0;

        for (let num of nums) {
            if (num === 0) {
                zeroCount++;
            } else {
                product *= num;
            }
        }

        if (zeroCount > 1) {
            return new Array(nums.length).fill(0);
        }

        const res = new Array(nums.length);

        for (let i = 0; i < nums.length; i++){

            if (zeroCount > 0){
                let curIsZero = nums[i] === 0;
                if(curIsZero) {
                    res[i] = product;
                } else{
                    res[i] = 0;
                }
            } else {
                res[i] = product / nums[i];
            }
        }

        return res;




    }
}
