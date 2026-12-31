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

    dfs(node, maxSoFar){
        let count = 0
        if(!node) return count;

        const curVal = node.val
        if(curVal >= maxSoFar){
            count += 1
        }

        let newMax = Math.max(curVal, maxSoFar)

        count += this.dfs(node.left, newMax)
        count += this.dfs(node.right, newMax)

        return count

    }

    goodNodes(root) {
        return this.dfs(root, -Infinity)
    }
}
