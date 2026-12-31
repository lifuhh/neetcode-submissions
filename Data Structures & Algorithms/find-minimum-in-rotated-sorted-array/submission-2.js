class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {

    let l = 0
    let r = nums.length - 1
    let leftmostVal = nums.at(0)
    let rightmostVal = nums.at(-1)


    if (leftmostVal <= rightmostVal) {
        return leftmostVal;
    }


    while (r >= l) {
        let mid = Math.floor((l + r) / 2)
        const midVal = nums.at(mid)
        console.log("MID VAL: " + midVal)
        const leftsideVal = nums.at(mid - 1)
        const rightsideVal = nums.at(mid + 1)

        if (midVal > rightsideVal) {
            return rightsideVal
        } else if (midVal < leftsideVal) {
            return midVal
        }

        if (midVal > rightmostVal) {
            l = mid + 1
            leftmostVal = rightsideVal


        } else if (midVal < leftmostVal) {
            r = mid - 1
            rightmostVal = leftsideVal
        }
    }


        


    }
}
