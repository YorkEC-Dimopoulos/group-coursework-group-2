let currentIndex = 0;
const images = document.querySelectorAll('.slider-wrapper img');
const featured = document.getElementById('featured');

function updateGallery() {

    const wrapper = document.getElementById('wrapper');
    const total = images.length;

    

    if (currentIndex > total - 3) currentIndex = 0;             // To jump to the first picture
    if (currentIndex < 0) currentIndex = total - 3;             // To jump to the last picture


    // To move the slider
    const offset = -currentIndex * 33.33;
    wrapper.style.transform = `translateX(${offset}%)`;


    // To highlight the middle one
    images.forEach(img => img.classList.remove('active')); 
    const middleIndex = currentIndex + 1; 
    images[middleIndex].classList.add('active');
    featured.src = images[middleIndex].src;
}

function moveSlide(step) {
    currentIndex += step;
    updateGallery();
}

// To click a small picture to jump to it
function jumpTo(index) {
    currentIndex = index - 1;            // Center the clicked image
    updateGallery();
}

updateGallery();                    // To run "updateGallery" function as soon as the page loads