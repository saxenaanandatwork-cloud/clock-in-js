const button = document.getElementById("stop-time");

function showTime(){
    const currTime = new Date();
    // console.log(currTime);
    const time = `${currTime.getHours()}:${currTime.getMinutes()}:${currTime.getSeconds()}`;

    document.getElementById("time").innerText = time;
}

// setTimeout(showTime, 1000);
let interval = setInterval(showTime, 1000);

button.addEventListener('click', () => clearInterval(interval));