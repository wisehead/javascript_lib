/*
2391. Minimum Amount of Time to Collect Garbage
Solved
Medium
Topics
premium lock icon
Companies
Hint
You are given a 0-indexed array of strings garbage where garbage[i] represents the assortment of garbage at the ith house. garbage[i] consists only of the characters 'M', 'P' and 'G' representing one unit of metal, paper and glass garbage respectively. Picking up one unit of any type of garbage takes 1 minute.

You are also given a 0-indexed integer array travel where travel[i] is the number of minutes needed to go from house i to house i + 1.

There are three garbage trucks in the city, each responsible for picking up one type of garbage. Each garbage truck starts at house 0 and must visit each house in order; however, they do not need to visit every house.

Only one garbage truck may be used at any given moment. While one truck is driving or picking up garbage, the other two trucks cannot do anything.

Return the minimum number of minutes needed to pick up all the garbage.

 

Example 1:

Input: garbage = ["G","P","GP","GG"], travel = [2,4,3]
Output: 21
Explanation:
The paper garbage truck:
1. Travels from house 0 to house 1
2. Collects the paper garbage at house 1
3. Travels from house 1 to house 2
4. Collects the paper garbage at house 2
Altogether, it takes 8 minutes to pick up all the paper garbage.
The glass garbage truck:
1. Collects the glass garbage at house 0
2. Travels from house 0 to house 1
3. Travels from house 1 to house 2
4. Collects the glass garbage at house 2
5. Travels from house 2 to house 3
6. Collects the glass garbage at house 3
Altogether, it takes 13 minutes to pick up all the glass garbage.
Since there is no metal garbage, we do not need to consider the metal garbage truck.
Therefore, it takes a total of 8 + 13 = 21 minutes to collect all the garbage.
Example 2:

Input: garbage = ["MMM","PGM","GP"], travel = [3,10]
Output: 37
Explanation:
The metal garbage truck takes 7 minutes to pick up all the metal garbage.
The paper garbage truck takes 15 minutes to pick up all the paper garbage.
The glass garbage truck takes 15 minutes to pick up all the glass garbage.
It takes a total of 7 + 15 + 15 = 37 minutes to collect all the garbage.
 

Constraints:

2 <= garbage.length <= 105
garbage[i] consists of only the letters 'M', 'P', and 'G'.
1 <= garbage[i].length <= 10
travel.length == garbage.length - 1
1 <= travel[i] <= 100
*/
function garbageCollection(garbage: string[], travel: number[]): number {
    const n = garbage.length;
    const map = new Map<string, number>();
    const types = ["G", "P", "M"];
    for (let i = n-1; i >= 0; i--) {
        if (map.size >= 3) break;
        const s = garbage[i];
        for (let t of types) {
            if (s.includes(t)) {
                if (!map.has(t)) {
                    map.set(t, i);
                }
            }
        }
    }

    let cost = 0;
    for (let k = 0; k < 3; k++) {
        const t = types[k];
        const h = map.get(t);
        if (h === undefined) continue;
        for (let i = 0; i <= h; i++) {
            const s = garbage[i];
            for (let c of s) {
                if (c === t) cost++;
            }
            if (i > 0) cost += travel[i-1];
        }
    }
    return cost;
};


function garbageCollection2(garbage: string[], travel: number[]): number {
  const n = garbage.length;
  const last: Record<string, number> = {};
  let pick = 0;

  for (let i = 0; i < n; i++) {
    pick += garbage[i].length;
    for (const c of garbage[i]) last[c] = i;
  }

  const prefix = new Array(n).fill(0);
  for (let i = 1; i < n; i++) {
    prefix[i] = prefix[i - 1] + travel[i - 1];
  }

  let cost = pick;
  for (const t of ["M", "P", "G"]) {
    if (t in last) cost += prefix[last[t]];
  }
  return cost;
}