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
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {

        let tortoise = head
        let hare = head

        while(hare !== null && hare.next !== null){
            tortoise = tortoise.next
            hare = hare.next.next

            if(hare && tortoise.val === hare.val){
                return true
            }
        }

        return false;

    }
}
