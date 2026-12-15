const menuBtn = document.querySelector('#menu-Btn');
const navLinks = document.querySelector('#navLinks')

menuBtn.addEventListener('click', function(){
  navLinks.classList.toggle('open');

  if ( navLinks.classList.contains('open') ) {
    menuBtn.textContent = '✕';
  }else {
    menuBtn.textContent = '☰'
  } 
});

