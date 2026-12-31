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
     * @return {number}
     */
    maxDepth(root) {

        if(!root) return 0

        let depth = 0
        let q = []
        q.push(root)

        while(q.length !== 0){
            const curQueueLength = q.length
            for(let i = 0; i < curQueueLength; i++){
                const node = q.shift()
                if(node.left) q.push(node.left)
                if(node.right) q.push(node.right)
            }

            depth += 1
        }


        return depth

    }
}
