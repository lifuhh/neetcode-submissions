class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {

        const mpq = new MaxPriorityQueue()

        for(const st of stones){
            mpq.enqueue(st)
        }

        while(mpq.size() >= 2){
            const first = mpq.dequeue()
            const second = mpq.dequeue()

            const remainder = first - second
            if(remainder !== 0){
                mpq.enqueue(remainder)
            }
        }

        return mpq.size() === 1 ? mpq.dequeue() : 0
    }
}
