/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {


        const hp = new MaxPriorityQueue()

        const st = [root]

        while(st.length > 0){
            const node = st.pop()
            if(!node) continue

            hp.enqueue(node.val)

            if(hp.size() > k){
                hp.dequeue()
            }

            st.push(node.left)
            st.push(node.right)
        }

        return hp.front()
        
    }
}
