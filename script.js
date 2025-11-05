//     // const api ="https://api.frankfurter.app/latest?from=EUR&to=JPY";
// const apis ="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";///eur/jpy.json
//    const dropdowns = document.querySelectorAll(".dropdown select");  
// const from =document.querySelector(".from select");
// const to =document.querySelector(".to select");

// // for (let flag in countryList) {
// //   console.log(flag+ "="+ countryList[flag]);
// // }
// for(select of dropdowns){
//     for(flag in countryList){
//         let newOption =document.createElement("option");
//         newOption.innerText=flag;
//          newOption.value=flag;

// if(select.name ==="from" && flag ==="USD"){
//     newOption.selected ="selected";
// }
// else if(select.name === "To" && flag ==="INR"){
//     newOption.selected = "selected";
// }
// select.append(newOption);
//     }
//     select.addEventListener("change",(event)=>{
// update(event.target);
//     });
// }
// let update=(elem)=>{
//     let flag = elem.value;
//     let cuncode = countryList[flag];
//     let newapi =`https://flagsapi.com/${cuncode}/flat/64.png`;
//     let img =elem.parentElement.querySelector("img");
//     img.src = newapi;
// };

// const btn = document.querySelector(".btn");

// btn.addEventListener("click", (evt) => {
//   evt.preventDefault();     
//   let amount = document.querySelector(".amount input");
//   let amtvalue = amount.value;
// if (amtvalue === "" || amtvalue < 1) {
//   amtvalue = 1;
//   amount.value = "1";
// }
// console.log(from.value,to,value);

// // const URL = `${apis}/${from}/${to}.json`;
// });
// ✅ Base API (latest and working)
const baseApi = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// Select elements
const dropdowns = document.querySelectorAll(".dropdown select");
const fromSelect = document.querySelector(".from select");
const toSelect = document.querySelector(".to select");
const btn = document.querySelector(".btn");
const msg = document.querySelector(".msg");

// Fill dropdowns with currency list
for (let select of dropdowns) {
  for (let flag in countryList) {
    let option = document.createElement("option");
    option.innerText = flag;
    option.value = flag;

    if (select.name === "from" && flag === "USD") {
      option.selected = "selected";
    } else if (select.name === "To" && flag === "INR") {
      option.selected = "selected";
    }

    select.append(option);
  }

  // Update flag when currency changes
  select.addEventListener("change", (event) => {
    updateFlag(event.target);
  });
}

// Function to update flag image
function updateFlag(elem) {
  let flagName = elem.value;
  let code = countryList[flagName];
  let imgUrl = `https://flagsapi.com/${code}/flat/64.png`;
  let imgElem = elem.parentElement.querySelector("img");
  imgElem.src = imgUrl;
}

// Handle conversion button click
btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

  let amountElem = document.querySelector(".amount input");
  let amtValue = amountElem.value;

  // Default amount validation
  if (amtValue === "" || amtValue < 1) {
    amtValue = 1;
    amountElem.value = "1";
  }

  const fromCurr = fromSelect.value.toLowerCase();
  const toCurr = toSelect.value.toLowerCase();

  msg.innerText = "Fetching exchange rate...";

  try {
    // ✅ Correct API endpoint
    const apiUrl = `${baseApi}/${fromCurr}.json`;

    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();
    const rate = data[fromCurr][toCurr];

    if (!rate) {
      msg.innerText = "Conversion rate not found.";
      return;
    }

    const converted = (amtValue * rate).toFixed(2);
    msg.innerText = `${amtValue} ${fromSelect.value} = ${converted} ${toSelect.value}`;
  } catch (error) {
    msg.innerText = "Error fetching data. Please try again later.";
    console.error("Error:", error);
  }
});
