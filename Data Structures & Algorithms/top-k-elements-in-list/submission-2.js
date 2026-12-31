class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        const counter = {};

        for (const num of nums) {
            counter[num] = (counter[num] || 0 ) + 1;
        }

        const heap = new MinPriorityQueue(x => x[1]);

        for(const [num, count] of Object.entries(counter)) {
            heap.enqueue([num, count]);

            if(heap.size() > k){
                heap.dequeue();
            }
        }

        const tbr = []

        for (let i = 0; i < k; i++){
            const [item, count] = heap.dequeue();
            tbr.push(item);
        }

        return tbr;


    }
}
