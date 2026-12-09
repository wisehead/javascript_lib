/*
1442. Count Triplets That Can Form Two Arrays of Equal XOR
Solved
Medium
Topics
premium lock icon
Companies
Hint
Given an array of integers arr.

We want to select three indices i, j and k where (0 <= i < j <= k < arr.length).

Let's define a and b as follows:

a = arr[i] ^ arr[i + 1] ^ ... ^ arr[j - 1]
b = arr[j] ^ arr[j + 1] ^ ... ^ arr[k]
Note that ^ denotes the bitwise-xor operation.

Return the number of triplets (i, j and k) Where a == b.

 

Example 1:

Input: arr = [2,3,1,6,7]
Output: 4
Explanation: The triplets are (0,1,2), (0,2,2), (2,3,4) and (2,4,4)
Example 2:

Input: arr = [1,1,1,1,1]
Output: 10
 

Constraints:

1 <= arr.length <= 300
1 <= arr[i] <= 108
*/
// 方法1：fill + map（推荐，不会出现引用同一个数组的坑）
function initMatrix(n: number): number[][] {
    return Array.from({ length: n }, () => Array(n).fill(0));
}

function countTriplets(arr: number[]): number {
    const n = arr.length;
    const dp = initMatrix(n);
    
    for (let i = 0; i < n; i++) {
        dp[i][i] = arr[i];
        for (let j = i+1; j < n; j++) {
            dp[i][j] = dp[i][j-1]^arr[j];
        }
    }
    // console.log(dp);
    let cnt = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i+1; j < n; j++) {
            for (let k = j; k < n; k++) {
                if (dp[i][j-1] === dp[j][k]) cnt++;
            }
        }
    }
    return cnt;
};


/*
 2. 可以消除矩阵和第三层循环（第 46–62 行）
    当前时间复杂度为 O(n³)，空间为 O(n²)。关键等价关系是：
    xor(i,j-1)=xor(j,k)
    ⟺ xor(i,k)=0
    固定 i、k 后，若整个区间异或为零，j 可以取 i+1 到 k，共 k-i 种。因此推荐：
*/

function countTriplets2(arr: number[]): number {
    const n = arr.length;
    let count = 0;

    for (let i = 0; i < n; i++) {
        let xor = arr[i];
        for (let k = i + 1; k < n; k++) {
            xor ^= arr[k];
            if (xor === 0) count += k - i;
        }
    }

    return count;
}