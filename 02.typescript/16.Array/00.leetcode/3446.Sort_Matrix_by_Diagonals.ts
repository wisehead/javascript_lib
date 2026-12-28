/*

Code


Testcase
Testcase
Test Result
3446. Sort Matrix by Diagonals
Solved
Medium
Topics
premium lock icon
Companies
Hint
You are given an n x n square matrix of integers grid. Return the matrix such that:

The diagonals in the bottom-left triangle (including the middle diagonal) are sorted in non-increasing order.
The diagonals in the top-right triangle are sorted in non-decreasing order.
 

Example 1:

Input: grid = [[1,7,3],[9,8,2],[4,5,6]]

Output: [[8,2,3],[9,6,7],[4,5,1]]

Explanation:



The diagonals with a black arrow (bottom-left triangle) should be sorted in non-increasing order:

[1, 8, 6] becomes [8, 6, 1].
[9, 5] and [4] remain unchanged.
The diagonals with a blue arrow (top-right triangle) should be sorted in non-decreasing order:

[7, 2] becomes [2, 7].
[3] remains unchanged.
Example 2:

Input: grid = [[0,1],[1,2]]

Output: [[2,1],[1,0]]

Explanation:



The diagonals with a black arrow must be non-increasing, so [0, 2] is changed to [2, 0]. The other diagonals are already in the correct order.

Example 3:

Input: grid = [[1]]

Output: [[1]]

Explanation:

Diagonals with exactly one element are already in order, so no changes are needed.

 

Constraints:

grid.length == grid[i].length == n
1 <= n <= 10
-105 <= grid[i][j] <= 105
*/
function sortMatrix(grid: number[][]): number[][] {
    const n = grid.length;
    for (let i = 0; i < n; i++) {
        let vec = [];
        for (let x = i, y = 0; x < n && y < n; x++, y++) {
            vec.push(grid[x][y]);
        }
        vec.sort((a, b) => b - a);
        for (let x = i, y = 0; x < n && y < n; x++, y++) {
            grid[x][y] = vec[y];
        }
    }
    for (let j = 1; j < n; j++) {
        let vec = [];
        for (let x = 0, y = j; x < n && y < n; x++, y++) {
            vec.push(grid[x][y]);
        }
        vec.sort((a, b) => a - b);
        for (let x = 0, y = j; x < n && y < n; x++, y++) {
            grid[x][y] = vec[x];
        }
    }
    return grid;
};



/**
 * 按对角线分组排序。
 *
 * 左上到右下走一步时 i、j 同时 +1，差 i - j 不变，所以同一条对角线共享这个键：
 *   key = 0  主对角线
 *   key > 0  主对角线下方（左下三角）
 *   key < 0  主对角线上方（右上三角）
 *
 * 题目要求：key >= 0 非递增（降序），key < 0 非递减（升序）。
 *
 * n = 3 时每个格子的键：
 *   0  -1  -2
 *   1   0  -1
 *   2   1   0
 *
 * 收集和写回都必须用同一种扫描顺序（这里是行优先），
 * 否则排好的数组会填到错误格子上。
 */
function sortMatrix2(grid: number[][]): number[][] {
    const n = grid.length;
    // 键是对角线编号 i - j，值是这条线上按行优先收集到的数字
    const diags = new Map<number, number[]>();

    // 第一段：行优先扫描。同一对角线上越靠右下的格子越晚被扫到，
    // 所以数组顺序就是“从上到下、从左到右”。
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const key = i - j;
            // 第一次见到这条线就新建空数组；之后拿到的是 Map 里同一条数组的引用
            const bucket = diags.get(key) ?? [];
            bucket.push(grid[i][j]);
            // 第一次必须 set；之后 set 只是把同一个引用写回去，结果不变
            diags.set(key, bucket);
        }
    }

    // 第二段：vals 仍是 Map 里那条数组的引用，sort 原地改，Map 里直接变成有序结果。
    // 数字必须写比较函数；默认 sort() 会按字符串比，10 会排在 2 前面。
    // Map 的遍历顺序是键第一次插入的顺序，各条对角线独立，先后不影响结果。
    for (const [key, vals] of diags) {
        vals.sort(key >= 0 ? (a, b) => b - a : (a, b) => a - b);
    }

    // 第三段：再按行优先写回。used 记录每条对角线已经填了几个数。
    const used = new Map<number, number>();
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const key = i - j;
            const idx = used.get(key) ?? 0;
            // ! 断言：这个 key 一定在第一段里出现过
            grid[i][j] = diags.get(key)![idx];
            used.set(key, idx + 1);
        }
    }
    return grid;
}