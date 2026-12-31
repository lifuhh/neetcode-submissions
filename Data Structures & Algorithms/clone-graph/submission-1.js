/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {

        if(!node || !node.val) return null
        if(node.neighbors.length === 0) return new Node(node.val, [])

        const nodeMaps = new Map()
        const output = []

        const q = new Queue()
        q.enqueue(node)
        const newRootNode = new Node(node.val, [])
        nodeMaps.set(node.val, newRootNode)

        const referenceToNode = newRootNode

        while(q.size() > 0){
            const curNode = q.dequeue()
            const curNodeVal = curNode.val


            const curNodeNeighbors = curNode.neighbors


            const curNodeCopy = nodeMaps.get(curNode.val)
            const curNodeCopyNeighbors = curNodeCopy.neighbors
            const curNodeCopyNeighborsSet = new Set(curNodeCopy.neighbors)

            if(curNodeNeighbors.length === 0 ) continue

            for(const nd of curNodeNeighbors){
                if(!nodeMaps.has(nd.val)){
                    nodeMaps.set(nd.val, new Node(nd.val, []))
                    q.enqueue(nd)
                }else{
                    const nodeCopy = nodeMaps.get(nd.val)
                    if(!curNodeCopyNeighborsSet.has(nodeCopy)){
                        curNodeCopyNeighbors.push(nodeCopy)
                        q.enqueue(nd)
                    }
                }
            }
        }

        return referenceToNode
    }
}
