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
     * @return {boolean}
     */

    constructor(){
        this.balanced = true
    }

    dfs(node){
        if(!node) return 0
        
        const lHeight = this.dfs(node.left)
        const rHeight = this.dfs(node.right)

        if(Math.abs(lHeight - rHeight) > 1){
            this.balanced = false
        } 

        return 1 + Math.max(lHeight, rHeight)
    }

    isBalanced(root) {
        this.dfs(root)
        return this.balanced
    }
}
