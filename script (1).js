// Free API without a key: https://open.er-api.com
const API_URL = "https://open.er-api.com/v6/latest/";

// currency code -> country code (for flag images from flagcdn.com)
const flags = {
  USD: "us", EUR: "eu", INR: "in", KGS: "kg", RUB: "ru", KZT: "kz",
  GBP: "gb", JPY: "jp", CNY: "cn", TRY: "tr", AED: "ae", CAD: "ca",
  AUD: "au", CHF: "ch", UZS: "uz", KRW: "kr", PLN: "pl", UAH: "ua"
};

const amountInput = document.getElementById("amount");
const resultText = document.getElementById("result");
const fromSelect = makeSelect("from", "INR");
const toSelect = makeSelect("to", "USD");

function flagImg(code) {
  return `<img src="https://flagcdn.com/w40/${flags[code]}.png" alt="${code}">`;
}

// Custom dropdown (a normal <select> can not show flags)
function makeSelect(id, startValue) {
  const box = document.getElementById(id);
  box.innerHTML = '<button type="button" class="select-btn"></button><ul class="select-list"></ul>';
  const btn = box.querySelector(".select-btn");
  const list = box.querySelector(".select-list");
  const select = { value: startValue };

  select.set = function (code) {
    select.value = code;
    btn.innerHTML = flagImg(code) + "<span>" + code + "</span><i></i>";
  };

  for (const code in flags) {
    const li = document.createElement("li");
    li.innerHTML = flagImg(code) + "<span>" + code + "</span>";
    li.addEventListener("click", function () {
      select.set(code);
      box.classList.remove("open");
      getRate();
    });
    list.appendChild(li);
  }

  btn.addEventListener("click", function () {
    box.classList.toggle("open");
  });

  select.set(startValue);
  return select;
}

async function getRate() {
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount < 0) {
    resultText.textContent = "Please enter a valid amount";
    return;
  }

  resultText.textContent = "Loading...";
  try {
    const response = await fetch(API_URL + fromSelect.value);
    const data = await response.json();
    if (data.result !== "success") throw new Error("API error");

    const rate = data.rates[toSelect.value];
    const total = (amount * rate).toLocaleString("en-US", { maximumFractionDigits: 4 });
    resultText.textContent = `${amount} ${fromSelect.value} = ${total} ${toSelect.value}`;
  } catch (error) {
    resultText.textContent = "Could not load the rate. Try again.";
  }
}

document.getElementById("get").addEventListener("click", getRate);
amountInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") getRate();
});

document.getElementById("swap").addEventListener("click", function () {
  const oldFrom = fromSelect.value;
  fromSelect.set(toSelect.value);
  toSelect.set(oldFrom);
  getRate();
});

// close dropdowns when clicking outside
document.addEventListener("click", function (e) {
  if (!e.target.closest(".select")) {
    document.querySelectorAll(".select").forEach(s => s.classList.remove("open"));
  }
});

getRate();
