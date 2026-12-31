/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {

        const dummy = new ListNode()
        let current = dummy

        const mpq = new MinPriorityQueue(a => a.val)

        for(const l of lists){
            if(l){
                mpq.enqueue(l)
            }
        }

        while(mpq.size() > 0){
            const nextNode = mpq.dequeue()
            current.next = nextNode
            current = current.next
            
            if(nextNode.next){
                mpq.enqueue(nextNode.next)
            }
        }

        return dummy.next



    }
}
