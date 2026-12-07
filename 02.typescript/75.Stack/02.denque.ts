/**
 * denque：用双端队列做栈（push/pop 都在同一端 = LIFO）
 * 安装：npm i（本目录 package.json 已含 denque）
 * 运行：npx tsx 02.denque.ts
 */
import Denque from "denque";

const s = new Denque<string>();

s.push("页面A"); // 入栈
s.push("页面B");
s.push("页面C");

console.log("peekBack:", s.peekBack()); // 页面C（栈顶，不出栈）
console.log("pop:", s.pop()); // 页面C（出栈）
console.log("pop:", s.pop()); // 页面B
console.log("length:", s.length); // 1
console.log("isEmpty:", s.isEmpty()); // false
console.log("剩余 peekBack:", s.peekBack()); // 页面A
