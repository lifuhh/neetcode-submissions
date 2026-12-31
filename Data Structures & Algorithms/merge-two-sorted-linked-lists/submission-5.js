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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {

        let dummy = new ListNode()
        let curPoint = dummy

        if(!list1) return list2
        if(!list2) return list1

        let curA = list1
        let curB = list2

        while(curA !== null && curB !== null) {
            if(curA.val < curB.val){
                curPoint.next = curA
                curA = curA.next
            }else{
                curPoint.next = curB
                curB = curB.next
            }
            curPoint = curPoint.next
        }

        if(curA){
            curPoint.next = curA
        }

        if(curB){
            curPoint.next = curB
        }

        return dummy.next

    }
}
