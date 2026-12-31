class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {

        if(tasks.length === 1) return 1;

        const map = new Map()

        for(const t of tasks){
            map.set(t, (map.get(t) || 0) + 1 )
        }

        let time = 0
        const mpq = new MaxPriorityQueue()
        const q = new Deque()

        for (const [k,v] of map.entries()){
            mpq.enqueue(v)
        }

        while(mpq.size() !== 0 || q.size() !== 0){
            time++

            if(mpq.size() > 0){
                const val = mpq.dequeue()
                if(val && val !== 1){
                    q.pushBack([val-1,time+n])
                }

            }

            if(q.size()){
                const [count, t] = q.front()
                if(t <= time){
                    const removed = q.popFront()
                    mpq.enqueue(removed[0])
                }
            }

        }

        return time
    }
}
