/*var myHeading = document.querySelector('h1')

myHeading.textContent= 'Be Kind';*/

/* global document */
// Select the image by ID
var dogImage = document.getElementById('dogImage');

// Add onclick event listener
dogImage.onclick = function () {
    var currentSrc = dogImage.getAttribute('src');
    if (currentSrc === '../images/puppy.jpg') {
        dogImage.setAttribute('src', '../images/dog.jpg');
    } else {
        dogImage.setAttribute('src', '../images/puppy.jpg');
    }
};
