// This is stats Div
let stats = document.getElementById("stats");
let dataNumber = document.querySelectorAll(".box .number");
let started = false; // function Started ? No

let section = document.querySelector(".our-skills");
let spans = document.querySelectorAll(".the-progress span");
// This is Section Div 
window.onscroll = function (){
    // This is Code Of Our-Skills And the-progerss
    if (window.scrollY >= section.offsetTop){
        spans.forEach((span) => {
            span.style.width = span.dataset.width;
        });
    }


    // This is Code Of Stats Div From Page HTML
    function startCount (el){
        let goal = el.dataset.goal;
        let count = setInterval( _ => {
            el.textContent++;
            if (el.textContent === goal){
                clearInterval(count)
            }
        },2000 / goal);
    }
    
    
    // Working It At OfSetTop This is Stats
    if (window.scrollY >= stats.offsetTop){
        if(!started){
            dataNumber.forEach((num) => startCount(num));
        }
        started = true;
    }
}


// Mange Count Dwon Date 


let countDwonDate = new Date("Dec 31 2027 23:59:59").getTime();


let counter = setInterval(() => {
    let dateNow = new Date().getTime();

    let dateDiff  = countDwonDate - dateNow;
    
    let days = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
    let hours = Math.floor(dateDiff % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
    let minutes = Math.floor(dateDiff % (1000 * 60 * 60) / (1000 * 60));
    let seconde = Math.floor(dateDiff % (1000 * 60) / (1000));
    
    document.querySelector(".days").innerHTML = days < 10 ? `0${days}` : days;
    document.querySelector(".hours").innerHTML = hours < 10 ? `0${hours}` : hours;
    document.querySelector(".minutes").innerHTML = minutes < 10 ? `0${minutes}` : minutes;
    document.querySelector(".seconde").innerHTML = seconde < 10 ? `0${seconde}` : seconde;

    if (dateDiff < 0){
        clearInterval(counter);
    }
}, 1000)

