const cEl=document.querySelector(".counter");
const bEl=document.querySelector(".loading-bar-front");


let  idx=0;

updateNum()

function updateNum() {
    cEl.innerText = idx+ "%"
    bEl.style.width= idx +"%"
    idx++
    if(idx<101){
        setTimeout(updateNum,40)
    }
}