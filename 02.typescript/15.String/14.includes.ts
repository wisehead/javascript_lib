const str = "hello world";
const sub = "world";

// 1. includes（最推荐，ES6+，返回 boolean）
str.includes(sub); // true
// 支持第二个参数：起始查找位置
str.includes(sub, 6);

// 2. indexOf
str.indexOf(sub) !== -1;
// indexOf 返回下标，找不到返回 -1

// 3. search，支持正则
str.search(/world/) !== -1;
