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

    dfs(node, curMax){
        if(!node) return 0

        let goodCount = 0
        const curVal = node.val

        if(curVal >= curMax) {
            goodCount += 1
        }

        goodCount += this.dfs(node.left, Math.max(curVal, curMax))
        goodCount += this.dfs(node.right, Math.max(curVal, curMax))

        return goodCount
    }

    goodNodes(root) {


        return this.dfs(root, root.val-1)

    }
}
