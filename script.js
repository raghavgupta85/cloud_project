const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const resultBox = document.getElementById("result");

// Load currency list
async function loadCurrencies() {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();

    const currencies = Object.keys(data.rates);

    currencies.forEach(cur => {
        let option1 = document.createElement("option");
        option1.value = cur;
        option1.text = cur;

        let option2 = document.createElement("option");
        option2.value = cur;
        option2.text = cur;

        fromSelect.appendChild(option1);
        toSelect.appendChild(option2);
    });

    fromSelect.value = "USD";
    toSelect.value = "INR";
}

loadCurrencies();

// Convert Currency
document.getElementById("convertBtn").addEventListener("click", async () => {
    let amount = document.getElementById("amount").value;
    let fromCur = fromSelect.value;
    let toCur = toSelect.value;

    if (amount <= 0) {
        resultBox.innerText = "Enter a valid amount!";
        return;
    }

    const url = `https://open.er-api.com/v6/latest/${fromCur}`;
    const res = await fetch(url);
    const data = await res.json();

    let rate = data.rates[toCur];
    let converted = (amount * rate).toFixed(2);

    resultBox.innerText = `${amount} ${fromCur} = ${converted} ${toCur}`;
});
