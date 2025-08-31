
let hrs=document.getElementById("hour");
let mins=document.getElementById("min");
let sec=document.getElementById("sec");
 setInterval(() =>{
    let currentTime=new Date();
    hrs.innerHTML =(currentTime.getHours()<10? "0":"")+currentTime.getHours();
    mins.innerHTML=(currentTime.getMinutes()<10? "0":"")+currentTime.getMinutes();
    sec.innerHTML=(currentTime.getSeconds()<10? "0":"")+currentTime.getSeconds();
    ampm.innerHTML=(currentTime.getHours()>=12?"PM":"AM");
   otherampm.innerHTML=(currentTime.getHours()>=12?"AM":"PM");
 },1000)
function stopwatch(){
    document.querySelector(".hidden").style.visibility="visible";
}
function stopwatchStart(){
    for(let i=0; i<=60;i++)
    {
        sec++;
    }
}

