/**
 * 泛型队列（FIFO：先进先出）
 * enqueue 入队（队尾），dequeue 出队（队头）
 */
class Queue<T> {
    private items: T[] = [];

    /** 入队：元素放到队尾 */
    enqueue(item: T): void {
        this.items.push(item);
    }

    /** 出队：取出队头元素；空队列返回 undefined */
    dequeue(): T | undefined {
        return this.items.shift();
    }

    /** 查看队头，不出队 */
    peek(): T | undefined {
        return this.items[0];
    }

    /** 当前元素个数 */
    size(): number {
        return this.items.length;
    }

    /** 是否为空 */
    isEmpty(): boolean {
        return this.items.length === 0;
    }

    /** 清空队列 */
    clear(): void {
        this.items = [];
    }

    /** 转为数组（队头在前） */
    toArray(): T[] {
        return [...this.items];
    }
}

// ---- 演示 ----
const q = new Queue<string>();

console.log("空队列?", q.isEmpty()); // true

q.enqueue("任务A");
q.enqueue("任务B");
q.enqueue("任务C");

console.log("size:", q.size()); // 3
console.log("peek:", q.peek()); // 任务A
console.log("内容:", q.toArray()); // ['任务A', '任务B', '任务C']

console.log("dequeue:", q.dequeue()); // 任务A
console.log("dequeue:", q.dequeue()); // 任务B
console.log("剩余:", q.toArray()); // ['任务C']

q.clear();
console.log("清空后 size:", q.size()); // 0
console.log("再 dequeue:", q.dequeue()); // undefined
