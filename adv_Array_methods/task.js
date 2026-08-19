let marks = [45, 60, 75, 52, 90, 38, 65];
let selected = marks.filter(mark => mark >= 60);
let bonusMarks = selected.map(mark => mark + 5);
console.log("Marks",selected);
console.log("Bonus marks",bonusMarks);


let prices = [250, 600, 450, 800, 1000, 300];
let selectedPrices = prices.filter(price => price > 500);
let discountedPrices = selectedPrices.map(price => price - 100);
let total = discountedPrices.reduce((sum, price) => sum + price, 0);
console.log("Selected Prices:", selectedPrices);
console.log("Discounted Prices:", discountedPrices);
console.log("Total Amount:", total);