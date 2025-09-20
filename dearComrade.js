

const imageBox = document.querySelector(".img-box");
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            imageBox.classList.add("show");
        }
        else {
            imageBox.classList.remove("show")
        }
    });
});
observer.observe(imageBox);


const slides = document.querySelectorAll(".slide")
let index = 0;
const nextHandler = (x) => {
    index += x;
    slider(index)

}
const previousHandler = (x) => {
    index -= x
    slider(index)
}

function slider(n) {
    slides.forEach(slide => {
        slide.style.display = "none"

    });

    if (index < 0) {
        index = slides.length - 1;
        n = slides.length
    }
    if (n >= slides.length) {
        index = 0;
        n = 0
    }
    slides[n].style.display = "block"
}
slider(0)

var newWindow;

function openHandler() {
    newWindow = window.open("form.html","_blank"," width=500px,height=400px, top=200px,left=400px")
    
}