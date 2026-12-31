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
     * @return {number[][]}
     */
    levelOrder(root) {

        const output = []
        if(!root) return output

        const q = new Queue()
        q.push(root)

        while(q.size() > 0){
            const levelContent = []
            const curLevelSize = q.size()
            for(let i = 0; i < curLevelSize; i++){
                const node = q.pop()
                levelContent.push(node.val)

                if(node.left) q.push(node.left)
                if(node.right) q.push(node.right)

            }

            output.push(levelContent)
        }

        return output

    }
}
