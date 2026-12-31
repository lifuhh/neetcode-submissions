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
     * @return {number[]}
     */
    rightSideView(root) {

        const output = []

        if(!root) return output

        const q = new Queue()
        q.push(root)

        while(q.size() > 0){

            const levelSize = q.size();

            for(let i = 0; i < levelSize; i++){
                const node = q.pop()
                if(node.left){
                    q.push(node.left)
                }
                if(node.right) {
                    q.push(node.right)
                }

                if(i !== levelSize - 1){
                    continue
                }else{
                    output.push(node.val)
                }
            }
        }

        return output;
    }
}
