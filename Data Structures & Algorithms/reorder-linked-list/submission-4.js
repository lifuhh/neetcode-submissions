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
     * @return {void}
     */
    reorderList(head) {

    let dummy = new ListNode(null, head)
    let slow = head
    let fast = head

    while (fast !== null && fast.next !== null) {
        slow = slow.next
        fast = fast.next.next
    }

    let reversedEnd = null
    let reversedStart = slow.next
    slow.next = null

    while (reversedStart !== null) {
        let temp = reversedStart.next
        reversedStart.next = reversedEnd
        reversedEnd = reversedStart
        reversedStart = temp
    }

    let newListStart = dummy.next
    let reversedHalfStart = reversedEnd

    while (reversedHalfStart !== null) {
        let temp = newListStart.next
        let secondTemp = reversedHalfStart.next

        newListStart.next = reversedHalfStart
        reversedHalfStart.next = temp

        newListStart = temp
        reversedHalfStart = secondTemp
    }
    }
}
