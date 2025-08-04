let timer = document.querySelector("#time");
let time = 60;

let hit = document.querySelector("#hit");
let count = 0;
let score = 0;
let result = document.querySelector("#score");

let reset = document.querySelector('.reset') 
let game = document.querySelector('#over')  
let value = document.querySelector(".value");






document.getElementById("btn").addEventListener("click", function () {
    location.reload();
});



function over() {
    if (time == 0) {
    let gameMsg = `Game Over, Your score is ${score} `
    
    reset.style.display="block";
    game.innerHTML= gameMsg;    
}
    

}


let bottom = document.querySelector('.pbtm');
function makeBubbles() {
let clutter = ''


for (let i = 1; i <= 120; i++) {
    clutter += `<div class="bubble">${Math.floor(Math.random() * 10)}</div>`  
}
bottom.innerHTML = clutter;

}
function timerCounter() {
    
     
     let timeInterval = setInterval(() => {
        if (time>0) {
        time--;
        timer.innerHTML = time;    
        }
        else{
            over();
        clearInterval(timeInterval);

   }

    }, 1000);

   

   

    
}
timerCounter()
makeBubbles()

let bubbles = document.querySelectorAll('.bubble')

function getNewHit() {  

    let newhit = Math.floor(Math.random()*10)
    // console.log(newhit);
    
    hit.innerHTML = newhit


}
function changeHit() {
 
    
     bubbles.forEach((bubble)=>{
    bubble.addEventListener("click",function(){
   
//     console.log("bubble",bubble.innerHTML);
//    console.log("Hit",hit.innerHTML);

    if (bubble.innerHTML === hit.innerHTML) {
            
            console.log("same"); 

            
            getNewHit();
            
            
            
        }
    else{
        console.log('not Same');
        value.style.display='block';
        value.innerHTML = `hit the ${bubble.innerHTML}`  

// document.body.innerHTML = "value not Same";
        
    } 
})

})
}


    bubbles.forEach((bubble)=>{
    bubble.addEventListener("click",function(){
       
        
         if (bubble.innerHTML === hit.innerHTML) {
            
             score += 10;
            
            result.innerHTML=score;
            
            
            
        }
        else{
        console.log('not Same');
// document.body.innerHTML = "value not Same";
        
        } 

        
           
            
       
       
        
        
    })
})






getNewHit();
changeHit();










