// ১. Block Scope-এর পার্থক্য

if(true) {
    var a = 10; 
    let b = 20;
}

console.log(a) // 10 (if ব্লকে র বা ইরে ও পা ওয়া গে ল!)

// console.log(b); // ReferenceError: b is not defined


// 2. hoisting & TDZ
console.log(x)
var x = 5;


// ৩. ইন্টা রভি উয়ে র সবচে য়ে ট্রি কি TDZ Shadowing প্রশ্ন:

let price = 100;
function checkPrice() {
    console.log(price);
    
}
checkPrice()



// Closure

function createCounter() {
    let count = 0; // বাইরের কেউ সরাসরি এই count বদলা তে পা রবে না

    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count,
    };

}

const counter = createCounter();
console.log(counter.increment())
console.log(counter.increment())
console.log(counter.getCount())



// ভুল আউটপুট (var হলো function-scoped, সব callback একই i শে য়া র করে )
for (var i = 1; i <= 3; i++) {
setTimeout(() => console.log("var:", i), 100);
}
// আউটপুট: var: 4, var: 4, var: 4
// সঠি ক সমা ধা ন (let হলো block-scoped, প্রতি বা র নতুন i তৈ রি হয়)
for (let j = 1; j <= 3; j++) {
setTimeout(() => console.log("let:", j), 100);
}
// আউটপুট: let: 1, let: 2, let: 3


// map, filter, reduce

const products = [
  { name: "Phone", price: 20000, inStock: true },
  { name: "Laptop", price: 80000, inStock: false },
  { name: "Mouse", price: 1000, inStock: true },
];

// map: সব প্রোডাক্টের নাম
const name1 = products.map((p) => p.name);
console.log(name1)


// filter: যেগুলো স্টকে আছে
const available = products.filter((p) => p.inStock);
console.log(available)


// reduce: স্টকে থাকা প্রোডাক্টের মোট দাম
const total = available.reduce((sum, item) => sum + item.price, 0);
console.log(total);


// Shallow Copy & Deep Copy 

const user1 = {
    name: "Rahim",
    address: {
        city: "Dhaka"
    },
};

// Shallow Copy 

const shallow = {...user1};
shallow.name = "Karim";
shallow.address.city = "Khulna";

console.log(user1.address.city);


// deep copy
const deep = structuredClone(user1);
deep.address.city = "Sylhet";

console.log(user1.address.city);



