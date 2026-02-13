let nums = [1, 2, 3, 4, 5, 6, 7];
console.log(nums);
// 1 add and remove data
// push()  to add data at last 
console.log("push data at last ");
nums.push(8);
console.log(nums);

//  pop()  remove last element 
console.log("pop last element ");
nums.pop(nums);
console.log(nums);

//  unshift() – add at start
console.log(" add at start");
nums.unshift(0);
console.log(nums);

// shift() – remove from start
console.log(" remove from start");
nums.shift(nums);
console.log(nums);

//  2. Searching Functions

//  indexOf()  find value by index 
console.log("indexo   find by index");
let arr = [10, 20, 30, 40];
console.log(arr.indexOf(40));

//  includes()    boolean output
console.log("includes");
console.log(arr.includes(30));

// find()    
console.log("find ");
let users = [{ id: 1 }, { id: 2 }];
let result = users.find(u => u.id === 2);
console.log(result);

// findindex
console.log("findindex");
let index = users.findIndex(u => u.id === 2);
console.log(index);

//  3 loop method 
// foreach
console.log("foreach method ");
const numbers = [11, 22, 33, 44, 55, 66, 77];
numbers.forEach(function (num) {
    console.log(num);
});

// arrow
console.log(" foreach method  arrow fun");
numbers.forEach(number => console.log(number));


//  map()  trafmorms an array  create new arrayc
console.log("map");
const num = [1, 2, 3, 4, 6, 7, 8];
const sqaure = num.map(num => num * 2);
console.log(sqaure);

//  filter()    filters values
console.log("filter");
let even = num.filter(n => n % 2 === 0);
console.log(even);

//  reduce()    single value 
console.log("reduce ");
let sum = num.reduce((total, n) => total + n, 0);
console.log(sum);


// 4  Modify Arrays
//  slice() -  copy portion
console.log("  slice ");
let arr3 = [1, 2, 3, 4];
console.log(arr3.slice(1, 3)); // [2,3]

// splice()  - add/  remove 
console.log("splice ");
arr3.splice(1, 1);
console.log(arr3);

//  concat 
console.log(" concat");
let a = [1, 2, 3, 4, 5, 6];
let b = [1, 2, 3, 4, 5, 6];
let c = a.concat(b)
console.log(c);

// 5. Sorting
// sorting 
console.log("Sorting ");
let d = [5, 8, 96, 7, 25, 9, 3, 8, 522];
console.log(d.sort());

//  reverse 
console.log("Reverse");
d.reverse();
console.log(d);


//6. Convert Arrays
//  join()
console.log('join');
let E = ["a", "b", "c"];
console.log(E.join(" | "));

// 7 Checking arrays
//  isArrary
let p = [2, 3, 4, , 6, 7];
console.log(" isArrasy");
console.log(Array.isArray(p));
