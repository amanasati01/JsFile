const startTime = new Date().getTime();
const endTIme = startTime;
while(endTime - startTime < 10000){
    endTime = new Date().getTime();
}
setTimeout(()=>{
    console.log("5 seconds have passed");
})
