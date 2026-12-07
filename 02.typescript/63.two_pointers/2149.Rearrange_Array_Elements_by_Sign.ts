/*
2149. Rearrange Array Elements by Sign
Solved
Medium
Topics
premium lock icon
Companies
Hint
You are given a 0-indexed integer array nums of even length consisting of an equal number of positive and negative integers.

You should return the array of nums such that the array follows the given conditions:

Every consecutive pair of integers have opposite signs.
For all integers with the same sign, the order in which they were present in nums is preserved.
The rearranged array begins with a positive integer.
Return the modified array after rearranging the elements to satisfy the aforementioned conditions.

 

Example 1:

Input: nums = [3,1,-2,-5,2,-4]
Output: [3,-2,1,-5,2,-4]
Explanation:
The positive integers in nums are [3,1,2]. The negative integers are [-2,-5,-4].
The only possible way to rearrange them such that they satisfy all conditions is [3,-2,1,-5,2,-4].
Other ways such as [1,-2,2,-5,3,-4], [3,1,2,-2,-5,-4], [-2,3,-5,1,-4,2] are incorrect because they do not satisfy one or more conditions.  
Example 2:

Input: nums = [-1,1]
Output: [1,-1]
Explanation:
1 is the only positive integer and -1 the only negative integer in nums.
So nums is rearranged to [1,-1].
 

Constraints:

2 <= nums.length <= 2 * 105
nums.length is even
1 <= |nums[i]| <= 105
nums consists of equal number of positive and negative integers.

*/
import { Deque } from "@datastructures-js/deque";

function rearrangeArray(nums: number[]): number[] {
    let n = nums.length;
    let i = 0;
    const pq = new Deque<number>();
    const nq = new Deque<number>();
    while (i < n) {
        if (i % 2 == 0) {//正数
            if (pq.size() > 0) {
                if (nums[i] > 0)
                    pq.pushBack(nums[i]);
                else if (nums[i] < 0)
                    nq.pushBack(nums[i]);
                nums[i] = pq.front()!;
                pq.popFront();
            } else if (nums[i] <= 0) {
                let j = i+1;
                while (j < n && nums[j] <= 0) {
                    j++;
                }
                if (nums[i] < 0) nq.pushBack(nums[i]);
                nums[i] = nums[j];
                nums[j] = 0;
            }
            i++;
        } else {//应该为负
            if (nq.size() > 0) {
                if (nums[i] < 0)
                    nq.pushBack(nums[i]);
                else if (nums[i] > 0)
                    pq.pushBack(nums[i]);
                nums[i] = nq.front()!;
                nq.popFront();
            } else if (nums[i] >= 0) {//当前为正或者空
                //往后找，并把位置置0
                let j = i+1;
                while (j < n && nums[j] >= 0) {
                    j++;
                }
                if (nums[i] > 0) pq.pushBack(nums[i]);
                nums[i] = nums[j];
                nums[j] = 0;
            }
            i++;
        }
    }
    return nums;
};

function rearrangeArray2(nums: number[]): number[] {
    const res = new Array<number>(nums.length);
    let pos = 0; // 偶数位放正
    let neg = 1; // 奇数位放负
    for (const x of nums) {
        if (x > 0) {
            res[pos] = x;
            pos += 2;
        } else {
            res[neg] = x;
            neg += 2;
        }
    }
    return res;
}
