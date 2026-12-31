class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {

        const mpq = new MinPriorityQueue()

        for(const n of nums){
            mpq.enqueue(n)

            if(mpq.size() > k){
                mpq.dequeue()
            }
        }

        return mpq.front()

    }
}
