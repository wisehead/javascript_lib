/**
 * 泛型栈（LIFO：后进先出）
 * push 入栈（栈顶），pop 出栈（栈顶）
 */
class Stack<T> {
    private items: T[] = [];

    /** 入栈：元素放到栈顶 */
    push(item: T): void {
        this.items.push(item);
    }

    /** 出栈：取出栈顶元素；空栈返回 undefined */
    pop(): T | undefined {
        return this.items.pop();
    }

    /** 查看栈顶，不出栈 */
    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    /** 当前元素个数 */
    size(): number {
        return this.items.length;
    }

    /** 是否为空 */
    isEmpty(): boolean {
        return this.items.length === 0;
    }

    /** 清空栈 */
    clear(): void {
        this.items = [];
    }

    /** 转为数组（栈底在前，栈顶在后） */
    toArray(): T[] {
        return [...this.items];
    }
}

// ---- 演示 ----
const s = new Stack<string>();

console.log("空栈?", s.isEmpty()); // true

s.push("页面A");
s.push("页面B");
s.push("页面C");

console.log("size:", s.size()); // 3
console.log("peek:", s.peek()); // 页面C
console.log("内容:", s.toArray()); // ['页面A', '页面B', '页面C']

console.log("pop:", s.pop()); // 页面C
console.log("pop:", s.pop()); // 页面B
console.log("剩余:", s.toArray()); // ['页面A']

s.clear();
console.log("清空后 size:", s.size()); // 0
console.log("再 pop:", s.pop()); // undefined
