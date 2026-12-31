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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {

            
    let l1Str = []
    while(l1){
        l1Str.unshift(l1.val)
        l1 = l1.next
    }

    let l2Str = []
    while(l2){
        l2Str.unshift(l2.val)
        l2 = l2.next
    }

    let l1Val = BigInt(l1Str.join("") || "0")
    let l2Val = BigInt(l2Str.join("") || "0")

    let tally = l1Val + l2Val
    tally = tally.toString()

    let dummy = new ListNode(0, null)
    let dummyPointer = dummy

    for(let i = tally.length; i > 0; i--){
        dummy.next = new ListNode(parseInt(tally.at(i-1)), null)
        dummy = dummy.next
    }

    return dummyPointer.next

    }
}
