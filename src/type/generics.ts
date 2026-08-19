
/**
 * Generics হলো এমন একটি পদ্ধতি, যার মাধ্যমে আমরা function, interface, type বা class-কে এমনভাবে লিখতে পারি যাতে একই code বিভিন্ন data type-এর জন্য কাজ করে, কিন্তু type safety বজায় থাকে।

সহজভাবে:

Generics = Type-কে parameter হিসেবে পাঠানো।
 */
interface Response<T> {
    data: T,
    status: number,
}

const transactionResponse: Response<string> = {
    data: 'Sylhet',
    status: 56
}


const transactionStatus: Response<boolean> = {
    data: false,
    status: 40,
}  


function identity<T>(value: T): T {
  return value;
}


function identify(value: number): number {
    return value;
}

const result = identify(50);
console.log(result)