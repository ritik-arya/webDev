 let gameSeq=[];
 let userSeq=[];
 let starts=false;
 let hgstscore=0;
 

let level=0;

let btns=["red","yellow","green","blue"];

let h2=document.querySelector("h2");
let btn=document.querySelector("button")


btn.addEventListener("click",function(){
    if(starts == false){
        starts=true;
    }
    if(level<1){
         levelup();
    }
   
})

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`
    let randIdx=Math.floor(Math.random()*4);
    let randcolor=btns[randIdx];
    let randBtn=document.querySelector(`.${randcolor}`);
   gameSeq.push(randcolor);
   console.log(gameSeq);
    btnFlash(randBtn);
    // console.log(randIdx)
    // console.log(randcolor)
    // console.log(randBtn)
}
function btnFlash(btn){
        btn.classList.add("flash");
         setTimeout(function(){
            btn.classList.remove("flash");
        },250)
    }

    function checkAns(idx){
        
        if(gameSeq[idx]===userSeq[idx]){
           if(userSeq.length == gameSeq.length){
           setTimeout(levelup,1000)
           }
        }
        else{
             h2.innerHTML=`Game Over! Your score was <b>${level} </b> <br> Press any key to Start.`
             document.querySelector("body").style.backgroundColor="red";
             setTimeout(function(){
                document.querySelector("body").style.backgroundColor="white";
             },150);
             let score=document.querySelector(".score");
              if(level>hgstscore){
                hgstscore=level;
                score.innerText=` Highest Score! ${hgstscore}`
              }
              
             reset();
        }

    }
function PressBtn(){
    let btn=this;
    btnFlash(btn);

    let userColor=btn.getAttribute("id")
    userSeq.push(userColor)
     checkAns( userSeq.length-1);
   }

 let allbtns=document.querySelectorAll(".btn");
    for (btn of allbtns){
        btn.addEventListener("click",PressBtn)
    }

function reset(){
    gameSeq=[];
    userSeq=[];
    level=0;
    starts=false;
}