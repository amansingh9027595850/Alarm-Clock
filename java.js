setInterval(()=>{
    let date = new Date();
    let  secondes= date.getSeconds()
    let minutes=date.getMinutes();
    let hower =(date.getHours())%12
    let am_pm = date.getHours()>=12?"PM":"AM"
    
    // let a = `${hower}:${minutes}:${secondes} ${am_pm}`
    let clock = document.getElementById("clock");
    clock.innerHTML=`${hower}:${minutes}:${secondes} ${am_pm}`;
},1000);

// function audio(){
let audio =new Audio('audio.wav');
//     audio.play();
// }

let card = document.getElementById("card");
card.addEventListener('click',(e)=>{
    //  e.stopPropagation()
    card.classList.toggle("dark");
    card.style.backgroundColor= card.classList.contains("dark")?'#eee' : '#222';
    card.style.color= card.classList.contains("dark")?'#222' : '#eee';
},false)
time.addEventListener('click',(e)=>{
   e.stopPropagation()
})
let btn =document.querySelectorAll(".btn");
btn[1].addEventListener('click',(e)=>{
    e.stopPropagation();
    

////////// gettin secondes //////////// 
    // let date = new Date();
    // let secondes = date.getSeconds()

    let c =clock.innerHTML;
    console.log(c) 
    // let a = Array.from(c)
    // console.log(c) 
    ///////getting hours //////////
    let present_hr = c.slice(0,2);
    // console.log(c.charAt(1)) 
    present_hr=Number.parseInt(present_hr[0]+present_hr[1])
    if(c.charAt(1)==':'){
        present_hr=c.slice(0,1);
        present_hr=Number.parseInt(present_hr[0])
    }
    console.log(present_hr)
    
    ////minutes
     let present_min = c.split(':')[1];
    present_min=Number.parseInt(present_min[0]+present_min[1])
    console.log(present_min)

    // present_min=Number.parseInt(present_min[0]+present_min[1])
    // // console.log(c.charAt(4))
    // if(c.charAt(4)==':'){
    //     present_min=c.slice(2,4);
    //     present_min=Number.parseInt(present_min[0]+present_min[1])
    //     // console.log(present_min[0]+present_min[1])
    // }
    // if(c.charAt(5)==':' ){
    //     present_min=c.slice(4,5);
    //     present_min=Number.parseInt(present_min[0])
    // }

    // // console.log(c.charAt(3)))
    // if(c.charAt(3)==':'){
    //     present_min=c.slice(2,3);
    //     present_min=Number.parseInt(present_min[0])
    // }
    // console.log(present_min)
    // // console.log(c.charAt(6),"hello")

    console.log(c.split(':')[1],"hello");

    //////secondes /////
    let present_sec = c.slice(6,8);
    present_sec=Number.parseInt(present_sec[0]+present_sec[1])
    if(c.slice(-6,-5)==':'){
        present_sec=c.slice(-5,-3);
        present_sec=Number.parseInt(present_sec[0]+present_sec[1])
    }
    if(c.slice(-5,-4)==':'){
        present_sec=c.slice(-4,-3);
        present_sec=Number.parseInt(present_sec[0])
    }
    console.log(present_sec)
    
    let hour = document.getElementById("hour").value;
    let min = document.getElementById("minutes").value;
    let sec = document.getElementById("sec").value;
    let am_pm =c.slice(-2)
    let Alarm= document.getElementById("Alarm")
    Alarm.innerHTML=`${hour}:${min}:${sec} ${am_pm}`    
    

    let finalH = hour-present_hr
    finalH=finalH*60*60;
    if(finalH>1){
        finalH=finalH-3599;
    }
    if(finalH<0){
        finalH=finalH+12
    }
    if(finalH==0){
        finalH=1
    }
    // if(finalH==0 && ){
    //     finalH=1
    // }
    
    let finalM = min-present_min
    console.log(min,"    ",present_min    ,"  ",finalM)
    if(finalM>1){
        finalM=finalM-59;
    } 
    if(finalM<0){
        finalM=finalM+60
    }
    finalM=finalM*60
    
    if(finalM==0){
        finalM=1
    }


    let finalS = sec-present_sec
    if(finalS<0){
        finalS=finalS+60
    }
   

console.log(finalH,finalM,finalS)
  setTimeout(()=>{
        audio.play()
    },1000*(finalH+finalM+finalS))



  
})
btn[2].addEventListener('click',(e)=>{
    e.stopPropagation();
    audio.pause()

})
