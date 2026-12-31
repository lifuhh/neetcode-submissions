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


    diameterOfBinaryTree(root) {

        function dfs(root, res) {
        if(root === null) return 0;

        const left = dfs(root.left, res);
        const right = dfs(root.right, res);

        res[0] = Math.max(res[0], left + right)

        return 1 + Math.max(left, right)
    }

        const res = [0]

        dfs(root, res);

        return res[0];

    }
}
