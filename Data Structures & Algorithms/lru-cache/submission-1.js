
class Node {
    constructor(key=0, val=0, prev=null, next=null){
        this.key = key;
        this.val = val;
        this.prev = prev;
        this.next = next;
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.valuesMap = new Map()
        this.capacity = capacity
        this.least = new Node()
        this.most = new Node()
        this.least.next = this.most
        this.most.prev = this.least
    }

    insert(node) {
        const latestMostFreq = this.most.prev;

        this.most.prev = node;
        latestMostFreq.next = node;
        node.next = this.most;
        node.prev = latestMostFreq;

    }

    remove(node) {
        const prevNode = node.prev;
        const nextNode = node.next;

        prevNode.next = nextNode;
        nextNode.prev = prevNode;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        const retrieved = this.valuesMap.get(key)
        if(!retrieved) return -1;
        
        this.remove(retrieved);
        this.insert(retrieved);

        return retrieved.val;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {

        const addedNode = new Node(key, value)

        if(this.valuesMap.has(key)){
            const existingNode = this.valuesMap.get(key)
            this.remove(existingNode)
        }
        this.insert(addedNode)
        this.valuesMap.set(key, addedNode)


        if(this.valuesMap.size > this.capacity){
            const leastUsed = this.least.next;
            const leastUsedKey = leastUsed.key;
            this.remove(leastUsed)
            this.valuesMap.delete(leastUsedKey)
        }

    }
}
