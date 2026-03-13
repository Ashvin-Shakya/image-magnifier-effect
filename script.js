document.querySelector(".magnify-container").addEventListener("mousemove", function(e){

const glass = this.querySelector(".magnify-glass");
const img = this.querySelector("img");

const pos = getCursorPos(this,e);
const x = pos.x;
const y = pos.y;

glass.style.left = x + "px";
glass.style.top = y + "px";

glass.style.backgroundImage = `url(${img.src})`;

glass.style.backgroundSize =
`${img.width * 1.5}px ${img.height * 1.5}px`;

glass.style.backgroundPosition =
`-${x*1.5 - glass.offsetWidth/2}px -${y*1.5 - glass.offsetHeight/2}px`;

});


function getCursorPos(element,e){

const rect = element.getBoundingClientRect();

return {
x: e.clientX - rect.left,
y: e.clientY - rect.top
};

}