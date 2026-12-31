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

        const q = []
        q.push(root)

        let depth = 0

        while(q.length > 0){

            const qRange = q.length

            for(let i = 0; i < qRange; i++){
                const node = q.shift()
                if(node.left){
                    q.push(node.left)
                }
                if(node.right){
                    q.push(node.right)
                }
            }

            depth++

        }

        return depth

    }
}
