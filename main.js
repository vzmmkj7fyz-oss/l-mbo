let xp = document.querySelector("#xp");
let rank = document.querySelector("#rank");
let Wtoken = document.querySelector("#Wtoken");
let crystal = document.querySelector("#crystal");
let XPvalue = 0;
let Wtokenvalue = 0;
let crystalvalue = 0;


xp.textContent= XPvalue;
Wtoken.textContent= Wtokenvalue;
crystal.textContent= crystalvalue;

const play = document.querySelector("#yellow");
const mainpage = document.querySelector("#mainpage");
const battle = document.querySelector("#battlepage");
const ground = document.querySelector("#ground");


let biome = 1;


play.addEventListener("click",() =>{
        mainpage.style.display = "none";
        battle.style.display ="block"
        
        
        if(biome == 1){
            ground.style.backgroundImage = "url(https://opengameart.org/sites/default/files/grass_block.png)";
            battle.style.backgroundImage =" url(https://wallpaperaccess.com/full/164553.png)"
           
        }
        
        
});

const playerA = document.querySelector("#playera");
const arrowleft = document.querySelector("#arrow1");
const arrowright = document.querySelector("#arrow2");

let X = 0;


arrowleft.addEventListener("touchstart",() =>{
   
    moveInterval = setInterval(() =>{
    X -= 2
    playerA.style.transform =`translate(${X}px)`;
    console.log(X);

    },0);
});
arrowleft.addEventListener("touchend",()=>{
   clearInterval(moveInterval);
})

arrowright.addEventListener("touchstart",() =>{
   
    moveInterval2 = setInterval(() =>{
    X += 2
    playerA.style.transform =`translate(${X}px)`;
    console.log(X)
    },10);
});
arrowright.addEventListener("touchend",()=>{
   clearInterval(moveInterval2);
})

check = setInterval(() => {
    if( -30 >= X){
              clearInterval(moveInterval);
    }else if(X >= 250){
        clearInterval(moveInterval2);
    }
}, 10);



