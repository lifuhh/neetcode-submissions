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

    getHeight(root){
        if(root === null) return 0;

        return (
            1 + Math.max(this.getHeight(root.left), this.getHeight(root.right))
        )
    }

    isBalanced(root) {
        if(root === null) return true;

        let left = this.getHeight(root.left);
        let right = this.getHeight(root.right);
        let diff = Math.abs(left - right)

        if (diff > 1) return false;

        return this.isBalanced(root.left) && this.isBalanced(root.right);

    }
}
