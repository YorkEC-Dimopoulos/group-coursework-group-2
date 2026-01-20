const images= [
    "../images/1up14.png",
    "../images/psaria5.jpg",
    "../images/psaria4.jpg",
    "../images/tagging2.jpg",
    "../images/random3.png",
    "../images/psaria1.png",
    "../images/random11.jpg",
    "../images/random8.jpg",
    "../images/atados14.jpg",
    "../images/random19.jpg",
    
    
]
let currentIndex = 0;
const mainImage = document.getElementById("current-image");

function showImage(index) {
    currentIndex = index;
    mainImage.src= images[currentIndex];
}
document.getElementById("next").onclick = function() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
};
document.getElementById("previous").onclick = function() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showImage(currentIndex);
};
const params = new URLSearchParams(window.location.search);
const startImage = params.get("img");
if (startImage !== null && images[startImage]){
    showImage(Number(startImage));
} else {
    showImage(0);
}
