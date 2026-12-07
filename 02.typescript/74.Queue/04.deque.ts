/**
 * @datastructures-js/deque：双端队列（两端都可入队/出队）
 * 运行：npm i && npx tsx 04.deque.ts
 */
import { Deque } from "@datastructures-js/deque";

const dq = new Deque<string>();

// 尾部入队
dq.pushBack("中间");
dq.pushBack("尾部");
// 头部入队
dq.pushFront("头部");

console.log("toArray:", dq.toArray()); // ['头部', '中间', '尾部']
console.log("front:", dq.front()); // 头部
console.log("back:", dq.back()); // 尾部
console.log("size:", dq.size()); // 3

console.log("popFront:", dq.popFront()); // 头部
console.log("popBack:", dq.popBack()); // 尾部
console.log("剩余:", dq.toArray()); // ['中间']
console.log("isEmpty:", dq.isEmpty()); // false

dq.clear();
console.log("清空后 size:", dq.size()); // 0
