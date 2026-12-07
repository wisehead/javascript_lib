/**
 * denque：高性能双端队列（BFS/算法常用）
 * 安装：npm i（本目录 package.json 已含 denque）
 * 运行：npx tsx 02.denque.ts
 */
import Denque from "denque";

const q = new Denque<string>();

q.push("任务A"); // 入队（队尾）
q.push("任务B");
q.push("任务C");

console.log("peekFront:", q.peekFront()); // 任务A（不出队）
console.log("shift:", q.shift()); // 任务A（出队）
console.log("shift:", q.shift()); // 任务B
console.log("length:", q.length); // 1
console.log("isEmpty:", q.isEmpty()); // false
console.log("剩余 peekFront:", q.peekFront()); // 任务C
