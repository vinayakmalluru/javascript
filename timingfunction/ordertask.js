let interval;
let timeout1;
let timeout2;
alert("🍗Order placed succesfully..")
alert("🍕 Food is preparing...");
timeout1 = setTimeout(function () {
    alert("✅ Food preparation done!");
}, 4000);

timeout2 = setTimeout(function () {
    alert("🍕 Ready to takeaway!");

    clearInterval(interval);
}, 6000);
