/*
2375. Construct Smallest Number From DI String
Solved
Medium
Topics
premium lock icon
Companies
Hint
You are given a 0-indexed string pattern of length n consisting of the characters 'I' meaning increasing and 'D' meaning decreasing.

A 0-indexed string num of length n + 1 is created using the following conditions:

num consists of the digits '1' to '9', where each digit is used at most once.
If pattern[i] == 'I', then num[i] < num[i + 1].
If pattern[i] == 'D', then num[i] > num[i + 1].
Return the lexicographically smallest possible string num that meets the conditions.

 

Example 1:

Input: pattern = "IIIDIDDD"
Output: "123549876"
Explanation:
At indices 0, 1, 2, and 4 we must have that num[i] < num[i+1].
At indices 3, 5, 6, and 7 we must have that num[i] > num[i+1].
Some possible values of num are "245639871", "135749862", and "123849765".
It can be proven that "123549876" is the smallest possible num that meets the conditions.
Note that "123414321" is not possible because the digit '1' is used more than once.
Example 2:

Input: pattern = "DDD"
Output: "4321"
Explanation:
Some possible values of num are "9876", "7321", and "8742".
It can be proven that "4321" is the smallest possible num that meets the conditions.
 

Constraints:

1 <= pattern.length <= 8
pattern consists of only the letters 'I' and 'D'.
*/
function smallestNumber(pattern: string): string {
    let low = 1;
    pattern += "I";
    let res = "";
    let i = 0;
    let d = 0;
    while (i < pattern.length) {
        if (pattern[i] === "I") {
            let high = low + d;
            low = high + 1;
            while (d > 0) {
                res += String(high--);
                d--;
            }
            res += String(high);
        } else {
            d++;
        }
        i++;
    }
    return res;
};

function smallestNumber2(pattern: string): string {
    const stack: number[] = [];
    const res: string[] = [];

    for (let i = 0; i <= pattern.length; i++) {
        stack.push(i + 1);
        if (i === pattern.length || pattern[i] === "I") {
            while (stack.length) {
                res.push(String(stack.pop()));
            }
        }
    }
    return res.join("");
}

function smallestNumber3(pattern: string): string {
    const n = pattern.length;
    const nums = Array.from({ length: n + 1 }, (_, i) => String(i + 1));

    let i = 0;
    while (i < n) {
        if (pattern[i] === "D") {
            let j = i;
            while (j < n && pattern[j] === "D") j++;
            // reverse nums[i..j]
            let l = i, r = j;
            while (l < r) {
                [nums[l], nums[r]] = [nums[r], nums[l]];
                l++; r--;
            }
            i = j;
        } else {
            i++;
        }
    }
    return nums.join("");
}
