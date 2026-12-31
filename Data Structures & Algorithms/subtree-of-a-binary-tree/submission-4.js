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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */

    isSame(a, b){
        if(!a && !b) return true
        
        if(a && b && a.val === b.val){
            return (this.isSame(a.left, b.left) && this.isSame(a.right, b.right))
        }else{
            return false
        }
    }

    isSubtree(root, subRoot) {

        if(!subRoot) return true
        if(!root) return false

        const st = [root]
        while(st.length > 0){
            const cur = st.pop()
            if(!cur) continue
            if(cur.val === subRoot.val){
                if(this.isSame(cur, subRoot)){
                    return true
                }
            }
            st.push(cur.left)
            st.push(cur.right)
        }

        return false


    }
}
