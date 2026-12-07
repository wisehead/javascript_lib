/**
 * @datastructures-js/stack：教科书风格 LIFO API
 * 运行：npm i && npx tsx 03.datastructures_stack.ts
 */
import { Stack } from "@datastructures-js/stack";

const s = new Stack<number>();

s.push(1);
s.push(2);
s.push(3);

console.log("peek:", s.peek()); // 3
console.log("pop:", s.pop()); // 3
console.log("size:", s.size()); // 2
console.log("isEmpty:", s.isEmpty()); // false
console.log("pop:", s.pop()); // 2
console.log("pop:", s.pop()); // 1
console.log("isEmpty:", s.isEmpty()); // true
