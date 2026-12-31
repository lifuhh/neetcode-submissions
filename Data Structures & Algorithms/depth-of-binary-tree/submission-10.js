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
    maxDepth(root) {

        if(!root) return 0

        const st = []
        st.push([root,1])
        let res = 0

        while(st.length > 0){
            const [node, d] = st.pop()
            
            if(node){
                res = Math.max(res, d)
                st.push([node.left, d+1])
                st.push([node.right, d+1])
            }
        }
        
        return res

    }
}
