let temps=[-10,-5,0,5,10,15,20,25,30,35,40,45,50]
let citys=["new york","cairo","london","tokyo","paris","sydney","dubai","beirut"]
let card=document.getElementsByClassName("card");
let search=document.getElementsByClassName("search-bar");
let sun = document.querySelector(".sun img");
let temp=document.querySelector(".content h1");
let city=document.querySelector(".content h2");
let humidity=document.querySelector(".humidity h2");
let wind=document.querySelector(".wind h2");
function getWeather(){
    let cityIndex=citys.indexOf(search.value);
    console.log(cityIndex)
    temp.innerHTML=Math.round(Math.random()*50)+"°C"
    city.innerHTML=search.value
    humidity.innerHTML=(Math.floor(Math.random()*100))+"%"
    wind.innerHTML=(Math.floor(Math.random()*100))+"km/h"
    if (temp.value >=0){
        sun.src="images/rain.png"
    }
    else if (temp.value >=10){
        sun.src="images/mist.png"
    }
    else if (temp.value >=15){
        sun.src="images/rain.png"
    }
    else if (temp.value >=25){
        sun.src="images/cloud.png"
    }
    else if (temp.value >=35){
        sun.src="images/cloud.png"
    }
    else{
        sun.src="images/clear.png"
    }
    
}

