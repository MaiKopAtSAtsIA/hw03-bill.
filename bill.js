// ანგარიშის გამოთვლა / გაყოფა / და ჩაკირკიტება

const billtext = "832";
const friends = 2;
const wallet = 835;

//text to a number
const bill = Number(billtext);

// ნაშთი,თითოეულის გადასახდელი თანხა
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("Each friend should pay: " + share);
console.log("bill:", bill);
console.log("leftover:", leftover);
console.log("wallet:", wallet);

// how many friends can pay the bill? xaxaxa
const isEven = friends % 2 === 0;
console.log("Is the number of friends even?", isEven);

const canPay = wallet >= bill && bill > 0;
 console.log("Can the wallet cover the bill?", canPay);

// Number ("ten") prints NaN because it is not a number,is a word.javaScript will not convert it to a number.
console.log("Number('ten'):", Number("ten")); // NaN