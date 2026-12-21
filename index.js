// DIGITAL CLOCK PROGRAM


function updateclock(){
    const now = new Date();
    let hours = now.getHours();
    const medirem = hours >= 12 ? "PM" : "AM";
    
    hours = hours % 12 || 12 ;
    hours = hours;
    const minutes = now.getMinutes().toString().padStart(2,0);
    const seconds = now.getSeconds().toString().padStart(2,0);
    const timestring = `${hours}:${minutes}:${seconds} ${medirem}`;
    document.getElementById("clock").textContent = timestring;
}

updateclock();

setInterval(updateclock , 1000);