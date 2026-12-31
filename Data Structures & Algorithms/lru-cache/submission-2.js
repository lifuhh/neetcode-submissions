class Node {
    constructor(key, val, prev = null, next = null){
        this.key = key
        this.val = val
        this.prev = prev
        this.next = next
    }
}


class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity
        this.size = 0;
        this.most = new Node()
        this.least = new Node()
        this.cache = new Map()
        this.least.next = this.most
        this.most.prev = this.least 
    }

    insert(node){
        const curMostPrev = this.most.prev
        node.next = this.most
        curMostPrev.next = node

        node.prev = curMostPrev
        this.most.prev = node

        this.cache.set(node.key, node)

        this.size++;
    }

    remove(node){
        const nodePrev = node.prev
        const nodeNext = node.next

        nodePrev.next = nodeNext
        nodeNext.prev = nodePrev

        this.cache.delete(node.key, node)

        this.size--
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if(this.cache.has(key)){
            //update used frequency
            const usedNode = this.cache.get(key)
            this.remove(usedNode)
            this.insert(usedNode)

            return usedNode.val
        }

        return -1
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        const newNode = new Node(key, value)

        if(this.cache.has(key)){
            const oldNode = this.cache.get(key)
            this.remove(oldNode)
            this.insert(newNode)
        } else {
            this.insert(newNode)
            if(this.size > this.capacity){
                const leastUsedNode = this.least.next
                this.remove(leastUsedNode)
            }
        }
    
    }
}
