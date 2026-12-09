// 方法1：fill + map（推荐，不会出现引用同一个数组的坑）
function initMatrix(n: number): number[][] {
  return Array.from({ length: n }, () => Array(n).fill(0));
}

// 用法
const mat = initMatrix(3);
console.log(mat);
