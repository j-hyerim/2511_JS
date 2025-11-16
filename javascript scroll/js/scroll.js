window.onload = function(){
    const page = document.getElementById("page");
    if (page) requestAnimationFrame(scrollEvent);
};

let lastTs = null;
let axis = 'x';
let speed = 50; 

function scrollEvent(ts) {
    if (lastTs == null) lastTs = ts;
    
    const dt = (ts - lastTs) / 1000;          
    const dist = speed * dt;                 

    window.scrollBy({ left: dist, top: 0, behavior: 'auto' });
    
    lastTs = ts;
    requestAnimationFrame(scrollEvent);
}