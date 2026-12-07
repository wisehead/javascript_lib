/**
 * @datastructures-js/queue：教科书风格 FIFO API
 * 运行：npm i && npx tsx 03.datastructures_queue.ts
 */
import { Queue } from "@datastructures-js/queue";

const q = new Queue<number>();

q.enqueue(1);
q.enqueue(2);
q.enqueue(3);

console.log("front:", q.front()); // 1
console.log("dequeue:", q.dequeue()); // 1
console.log("size:", q.size()); // 2
console.log("isEmpty:", q.isEmpty()); // false
console.log("dequeue:", q.dequeue()); // 2
console.log("dequeue:", q.dequeue()); // 3
console.log("isEmpty:", q.isEmpty()); // true
