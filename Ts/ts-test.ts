// ১. Interface (Object-এর জন্য + extends + Merging)

interface User {
  id: string;
  name: string;
}

// Declaration Merging: একই নামে আবার লিখলে দুটি মিলে যায়!
interface User {
  email: string;
}

// Extends দিয়ে নতুন interface
interface AdminUser extends User {
  role: "ADMIN" | "SUPER_ADMIN";
}

// ২. Type Alias (Object, Union, Primitive—সবকিছুর জন্য)
type OrderStatus = "PENDING" | "PAID" | "CANCELLED"; // এটা interface দিয়ে হবে না!

type Order = {
  id: string;
  status: OrderStatus;
};

// Intersection (&) দিয়ে জোড়া লাগানো
type PaidOrder = Order & {
  paidAt: Date;
};

// ❌ খারাপ: any দিলে ভুল কোডেও TS কোনো এরর দেখাবে না (প্রোডাকশনে ক্র্যাশ!)
function printBad(data: any) {
  console.log(data.toUpperCase());
}

// একটি common প্রপার্টি `success` দিয়ে দুই অবস্থাকে আলাদা করা (Discriminated Union)

type APiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

function handleResponse(res: APiResponse<{ name: string }>) {
  if (res.success) {
    console.log("User:", res.data.name);
  } else {
    console.log("Error:", res.error);
  }
}

// ❌ Generics ছাড়া: শুধু number অ্যারের প্রথম আইটেম আনতে পারে
//   function getFirstNumber(arr: number[]): number {
//     return arr[0]
//   }

// ✅ Generics দিয়ে: যেকোনো টাইপের অ্যারের জন্য কাজ করবে + টাইপ মনে রাখবে!
function getFirstItem<T>(arr: T[]): T {
  return arr[0];
}

const firstNum = getFirstItem<number>([10, 20, 30]); // TS জানে এটা number
const firstName = getFirstItem(["Rahim", "Karim"]); // TS নিজেই বুঝেছে এটা string!

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}

// ১. Omit: নির্দিষ্ট প্রপার্টি বাদ দিয়ে নতুন টাইপ বানানো
// নতুন ইউজার তৈরির সময় `id` লাগবে না, আবার ফ্রন্টএন্ডে পাঠানোর সময় `password` বাদ দেবো:

type CreateUserDTO = Omit<User, "id">;
type PublicUser = Omit<User, "password">;

// ২. Partial: সব প্রপার্টিকে optional (?) বানিয়ে দেয় (PATCH / Update API-তে দারুণ কাজে লাগে!)
type UpdateUserDTO = Partial<Omit<User, "id" | "email">>;

// ৩. Pick: পুরো অবজেক্ট থেকে শুধু দরকারের কয়েকটি প্রপার্টি বেছে নেওয়া
type UserPreview = Pick<User, "id" | "name">;

function processValue(val: unknown): number | null {
  if (typeof val === "string") {
    return val.length;
  }

  if (typeof val === "number") {
    return val * 2;
  }

  console.log("এটি স্ট্রিং বা নাম্বার নয়:", val);
  return null;
}

// টেস্ট কল:
console.log(processValue("Hello")); // 5
console.log(processValue(15));      // 30
console.log(processValue(true));    // এটি স্ট্রিং বা নাম্বার নয়: true → null

interface Product {
  id: string;
  title: string;
  price: number;
  stock: number;
}

type CreateProductInput = Omit<Product, "id">;

type UpdateProductInput = Partial<Omit<Product, "id">>;

type ProductCard = Pick<Product, "id" | "title" | "price">;
