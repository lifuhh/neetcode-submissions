/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

// 6: [1,2,3,4,5,6], n=3:  0,0 | 0,1 | 0,2 | 0,3 | 1,4 | 2,5 | 3,6 |

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {


    const dummy = new ListNode(null, head)

    let slow = dummy
    let fast = dummy

    for (let i = 0; i < n; i++){
        fast = fast.next
    }

    while(fast.next !== null){
        slow = slow.next
        fast = fast.next
    }

    slow.next = slow.next.next

    return dummy.next
    }
}
