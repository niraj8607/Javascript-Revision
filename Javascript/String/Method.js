const hello = "             Hello             ";
const ans = hello.trim();
console.log(ans);

//toUpper and Lower Case

const university = "Lovely Professional University";
console.log(university.toLowerCase());
console.log(university.toUpperCase());
console.log(university.indexOf("o"));
console.log(university.indexOf("P"));

//method chaining

console.log(hello.trim().toUpperCase());

//slice methods 

const code = "I love coding";
const ans1 = code.slice(0,8);
console.log(ans1);
console.log(code.slice(3));
console.log(code.slice(-2));

//replace
const name = "Niraj";
console.log(name.replace("Niraj", "xxx"));
const gf = "Nikky";
console.log(gf.replace("Nikky", "I love you "));

//repeat

const fruit = "Mango";
console.log(fruit.repeat(5));

