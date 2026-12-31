class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */

    getEuclideanDist(x,y){
        return Math.sqrt(((x-0)**2)+((y-0)**2))
    }

    kClosest(points, k) {

        const output = []

        function comparator(p1, p2){
            const [p1x, p1y] = p1
            const p1dist = Math.sqrt(((p1x-0)**2)+((p1y-0)**2))

            const [p2x, p2y] = p2
            const p2dist = Math.sqrt(((p2x-0)**2)+((p2y-0)**2))

            return p1dist - p2dist
        }

        const pq = new PriorityQueue(comparator)
        for(const co of points){
            pq.enqueue(co)
        }

        for(let i = 0; i < k; i++){
            output.push(pq.dequeue())
        }

        return output
    }
}
