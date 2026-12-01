const profilePhotos = [
  { src: '12.jpg', alt: 'First photo placeholder — replace with your photo' },
  { src: '2026.jpeg', alt: 'Second photo placeholder — replace with another photo of you' },
];
let currentPhoto = 0;
const photo = document.querySelector('#profile-photo');

function showPhoto(index) {
  currentPhoto = (index + profilePhotos.length) % profilePhotos.length;
  photo.src = profilePhotos[currentPhoto].src;
  photo.alt = profilePhotos[currentPhoto].alt;
}

document.querySelector('#next-photo').addEventListener('click', () => showPhoto(currentPhoto + 1));
document.querySelector('#previous-photo').addEventListener('click', () => showPhoto(currentPhoto - 1));
photo.addEventListener('click', () => showPhoto(currentPhoto + 1));
photo.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    showPhoto(currentPhoto + 1);
  }
});
