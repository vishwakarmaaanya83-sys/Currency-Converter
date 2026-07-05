const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1";

const country = document.querySelectorAll("#country select");
const btn = document.querySelector(".msg button");
const fromCurr =document.querySelector("#from select");
const toCurr =document.querySelector("#to select");
const conv = document.querySelector("#converter");

for(let select of country){

    for(let currCode in countryList){

        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name == "from" && currCode === "USD"){

            newOption.selected = "selected";
        }else if(select.name == "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
         select.append(newOption);
    }
    select.addEventListener("change",(evt) =>{

        updateFlag(evt.target);
    })
}

const updateFlag = (element) =>{

    let currCode = element.value;
    let countrycode = countryList[currCode];
    let newSrc =`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click",async(evt)=>{
   // evt.preventDefault();
    let amount = document.querySelector("#Amount input");
    let amoValue = amount.value;
    if(amoValue === "" || amoValue<1){
        amoValue=1;
        amount.value = "1";
        alert("value can not be negative");
    }

   const URL = `${BASE_URL}/currencies/${fromCurr.value.toLowerCase()}.json`;

    let response = await fetch(URL);

    let data = await response.json();

    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    conv.innerText = rate*amoValue;
});
