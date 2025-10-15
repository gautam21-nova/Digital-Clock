function Myfun(){
    let DateTime = new Date();
    let H = DateTime.getHours();
    let M = DateTime.getMinutes();
    let S = DateTime.getSeconds();
    document.getElementById("hour").innerText = H<10?"0"+H:H;
    document.getElementById("min").innerText = M<10?"0"+M:M;
    document.getElementById("sec").innerText = S<10?"0"+S:S;
}

setInterval(Myfun,1000);