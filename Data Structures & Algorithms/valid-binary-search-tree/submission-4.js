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
    isValidBST(root) {

        let isValid = true

        const st = [[root, -Infinity, Infinity]]

        while(isValid && st.length > 0){
            const [node, minRange, maxRange] = st.pop()

            if(node.val <= minRange || node.val >= maxRange){
                isValid = false;
                break;
            }

            if(node.left){
                st.push([node.left, minRange, node.val])
            }
            if(node.right){
                st.push([node.right, node.val, maxRange])
            }
        }

        return isValid

    }
}
