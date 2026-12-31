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
    constructor(){
        this.res = 0;
    }


    diameterOfBinaryTree(root) {
        function dfs(root) {
            if(root === null) return 0;

            const left = dfs(root.left);
            const right = dfs(root.right);

            this.res = Math.max(this.res, left + right)

            return 1 + Math.max(left, right)
        }

        dfs = dfs.bind(this);
        dfs(root);
        return this.res;

    }
}
