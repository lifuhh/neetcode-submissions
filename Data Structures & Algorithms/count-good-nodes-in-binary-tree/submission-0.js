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
    goodNodes(root) {

        let tally = 0
        if(!root) return tally
        const stack = [[root, root.val]]

        while(stack.length > 0){
            const [curNode, curMax] = stack.pop()

            if(curNode.val >= curMax){
                tally += 1
            }

            let newMax = Math.max(curMax, curNode.val)
            if(curNode.right){
                stack.push([curNode.right, newMax])
            }
            if(curNode.left){
                stack.push([curNode.left, newMax])
            }
        }

        return tally

    }
}
