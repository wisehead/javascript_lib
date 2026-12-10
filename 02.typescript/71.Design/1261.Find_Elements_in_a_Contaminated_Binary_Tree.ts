/*
1261. Find Elements in a Contaminated Binary Tree
Solved
Medium
Topics
premium lock icon
Companies
Hint
Given a binary tree with the following rules:

root.val == 0
For any treeNode:
If treeNode.val has a value x and treeNode.left != null, then treeNode.left.val == 2 * x + 1
If treeNode.val has a value x and treeNode.right != null, then treeNode.right.val == 2 * x + 2
Now the binary tree is contaminated, which means all treeNode.val have been changed to -1.

Implement the FindElements class:

FindElements(TreeNode* root) Initializes the object with a contaminated binary tree and recovers it.
bool find(int target) Returns true if the target value exists in the recovered binary tree.
 

Example 1:


Input
["FindElements","find","find"]
[[[-1,null,-1]],[1],[2]]
Output
[null,false,true]
Explanation
FindElements findElements = new FindElements([-1,null,-1]); 
findElements.find(1); // return False 
findElements.find(2); // return True 
Example 2:


Input
["FindElements","find","find","find"]
[[[-1,-1,-1,-1,-1]],[1],[3],[5]]
Output
[null,true,true,false]
Explanation
FindElements findElements = new FindElements([-1,-1,-1,-1,-1]);
findElements.find(1); // return True
findElements.find(3); // return True
findElements.find(5); // return False
Example 3:


Input
["FindElements","find","find","find","find"]
[[[-1,null,-1,-1,null,-1]],[2],[3],[4],[5]]
Output
[null,true,false,false,true]
Explanation
FindElements findElements = new FindElements([-1,null,-1,-1,null,-1]);
findElements.find(2); // return True
findElements.find(3); // return False
findElements.find(4); // return False
findElements.find(5); // return True
 

Constraints:

TreeNode.val == -1
The height of the binary tree is less than or equal to 20
The total number of nodes is between [1, 104]
Total calls of find() is between [1, 104]
0 <= target <= 106
*/
// Definition for a binary tree node.
class TreeNode {
    val: number
    left: TreeNode | null
    right: TreeNode | null
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = (val===undefined ? 0 : val)
        this.left = (left===undefined ? null : left)
        this.right = (right===undefined ? null : right)
    }
}

class FindElements {
    _root : TreeNode | null;
    ret : boolean;
    constructor(root: TreeNode | null) {
        this._root = root;
        this.ret = false;
        const dfs = (node: TreeNode | null, cur: number) => {
            if (node === null) return;
            node.val = cur;
            dfs(node.left, cur*2 + 1);
            dfs(node.right, cur*2 + 2);
        }
        dfs(this._root, 0);
    }

    find(target: number): boolean {
        const dfs = (node: TreeNode | null, target: number): boolean => {
            if (this.ret === true) return true;
            if (node === null) return false;
            if (node.val === target) {
                this.ret = true;
                return true;
            }
            return dfs(node.left, target) || dfs(node.right, target);
        }
        this.ret = false;
        return dfs(this._root, target);
    }
}

/**
 * Your FindElements object will be instantiated and called as such:
 * var obj = new FindElements(root)
 * var param_1 = obj.find(target)
 */

class FindElements2 {
    private readonly seen = new Set<number>();

    constructor(root: TreeNode | null) {
        const dfs = (node: TreeNode | null, val: number): void => {
            if (!node) return;
            node.val = val;
            this.seen.add(val);
            dfs(node.left, val * 2 + 1);
            dfs(node.right, val * 2 + 2);
        };
        dfs(root, 0);
    }

    find(target: number): boolean {
        return this.seen.has(target);
    }
}
export {FindElements, FindElements2}