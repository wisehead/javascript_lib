/*
2997. Minimum Number of Operations to Make Array XOR Equal to K
Solved
Medium
Topics
premium lock icon
Companies
Hint
You are given a 0-indexed integer array nums and a positive integer k.

You can apply the following operation on the array any number of times:

Choose any element of the array and flip a bit in its binary representation. Flipping a bit means changing a 0 to 1 or vice versa.
Return the minimum number of operations required to make the bitwise XOR of all elements of the final array equal to k.

Note that you can flip leading zero bits in the binary representation of elements. For example, for the number (101)2 you can flip the fourth bit and obtain (1101)2.

 

Example 1:

Input: nums = [2,1,3,4], k = 1
Output: 2
Explanation: We can do the following operations:
- Choose element 2 which is 3 == (011)2, we flip the first bit and we obtain (010)2 == 2. nums becomes [2,1,2,4].
- Choose element 0 which is 2 == (010)2, we flip the third bit and we obtain (110)2 = 6. nums becomes [6,1,2,4].
The XOR of elements of the final array is (6 XOR 1 XOR 2 XOR 4) == 1 == k.
It can be shown that we cannot make the XOR equal to k in less than 2 operations.
Example 2:

Input: nums = [2,0,2,0], k = 0
Output: 0
Explanation: The XOR of elements of the array is (2 XOR 0 XOR 2 XOR 0) == 0 == k. So no operation is needed.
 

Constraints:

1 <= nums.length <= 105
0 <= nums[i] <= 106
0 <= k <= 106
*/
function minOperations(nums: number[], k: number): number {
    let xor = k;
    for (let x of nums) {
        xor = xor^x;
    }

    let cnt = 0;
    while (xor > 0) {
        cnt += (xor % 2);
        xor = xor>>1;
    }
    return cnt;
};

/**
 * 最小操作数 = popcount(XOR(nums) ^ k)
 *
 * diff = XOR(nums) ^ k，每一位 1 表示该位还和 k 不一致。
 * 每翻转某个数的某一位，就能改掉总 XOR 的对应一位，
 * 因此最小操作数 = diff 里 1 的个数。
 *
 * diff &= diff - 1：清掉 diff 二进制里最低位的那个 1（Brian Kernighan 算法）。
 * 原理：diff - 1 会把最低位 1 变 0，并把该位右边所有 0 变 1；
 * 再与原数 &，新变出来的 1 被原数的 0 清掉，只剩「去掉最低位 1」之后的值。
 *
 * 例：diff = 0b1100 (12)
 *   diff - 1     = 0b1011
 *   diff & (diff-1) = 0b1000  // 最低位 1 已清
 * 再一轮：0b1000 & 0b0111 = 0b0000，ops = 2
 *
 * 有多少个 1 就循环多少次，比逐位右移更快。
 */
function minOperations2(nums: number[], k: number): number {
    let diff = 0;
    for (const x of nums) diff ^= x;
    diff ^= k;

    let ops = 0;
    while (diff !== 0) {
        // 清掉最低位的 1：diff & (diff - 1)
        // 例：1100 & 1011 = 1000
        diff &= diff - 1;
        ops++;
    }
    return ops;
}
