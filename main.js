let s = document.getElementById("soat");
let m = document.getElementById("minut");
let sek = document.getElementById("sekund");

setInterval(() => {
    if (sek.innerHTML > 0) {
      
        sek.innerHTML = sek.innerHTML - 1;
    } 
    else if (m.innerHTML > 0) {
        
        m.innerHTML = m.innerHTML - 1;
        sek.innerHTML = 59;
    } 
    else if (s.innerHTML > 0) {
        
        s.innerHTML = s.innerHTML - 1;
        m.innerHTML = 59;
        sek.innerHTML = 59;
    }
}, 1000);