// Page fade
    document.body.classList.add('page-fade');

    // Typing effect
    const msg = document.querySelector('.message');
    const text = msg.textContent;
    msg.textContent = '';
    let i = 0;
    function type() {
      if (i < text.length) {
        msg.textContent += text.charAt(i);
        i++;
        setTimeout(type, 40);
      }
    }
    type();

    // Floating hearts
    function createHeart() {
      const heart = document.createElement('div');
      heart.textContent = '💖';
      heart.style.position = 'fixed';
      heart.style.left = Math.random()*100 + 'vw';
      heart.style.top = '100vh';
      heart.style.fontSize = '22px';
      heart.style.animation = 'rise 4s linear forwards';
      document.body.appendChild(heart);
      setTimeout(()=> heart.remove(), 4000);
    }
    setInterval(createHeart, 800);

    // Slideshow
    let slideIndex = 0;
    const slides = document.getElementsByClassName('slide');
    function showSlides() {
      for (let s of slides) s.style.display = 'none';
      slideIndex++;
      if (slideIndex > slides.length) slideIndex = 1;
      slides[slideIndex-1].style.display = 'block';
      setTimeout(showSlides, 3500);
    }
    showSlides();

    // Cursor sparkles
    document.addEventListener('mousemove', e => {
      const sparkle = document.createElement('div');
      sparkle.classList.add('sparkle');
      sparkle.style.left = e.pageX + 'px';
      sparkle.style.top = e.pageY + 'px';
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 600);
    });

    // Typing effect
    const msg = document.querySelector('.message');
    const text = msg.textContent;
    msg.textContent = '';
    let i = 0;
    function type() {
      if (i < text.length) {
        msg.textContent += text.charAt(i);
        i++;
        setTimeout(type, 40);
      }
    }
    type();// Floating hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.textContent = '💖';
  heart.style.position = 'fixed';
  heart.style.left = Math.random()*100 + 'vw';
  heart.style.top = '100vh';
  heart.style.fontSize = '24px';
  heart.style.animation = 'rise 4s linear forwards';
  document.body.appendChild(heart);
  setTimeout(()=> heart.remove(), 4000);
}
setInterval(createHeart, 800);
