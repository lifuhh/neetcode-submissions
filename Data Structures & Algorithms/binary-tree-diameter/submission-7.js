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
        this.h = 0
    }

    dfs(node) {
        if(node === null) return 0

        const l = this.dfs(node.left)
        const r = this.dfs(node.right)

        this.h = Math.max(this.h, l+r)

        return 1 + Math.max(l, r)
    }

    diameterOfBinaryTree(root) {

        this.dfs(root)
        return this.h

    }
}
