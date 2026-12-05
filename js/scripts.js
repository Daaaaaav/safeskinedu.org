document.addEventListener("DOMContentLoaded", function() {
    document.body.classList.add('fade-in');
});

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');

      navToggle.addEventListener('click', () => {
          nav.classList.toggle('active');
      });
});

document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const close = lightbox.querySelector('.close');

      document.querySelectorAll('[data-lightbox]').forEach(image => {
          image.addEventListener('click', function() {
              lightboxImg.src = this.src;
              lightbox.style.display = 'block';
          });
      });

      close.addEventListener('click', function() {
          lightbox.style.display = 'none';
      });

      lightbox.addEventListener('click', function(event) {
          if (event.target === lightbox) {
              lightbox.style.display = 'none';
          }
      });
});

document.addEventListener('DOMContentLoaded', function() {
    const loading = document.querySelector('.loading');
    setTimeout(() => {
        loading.style.display = 'none';
    }, 1000);

            });

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');

      navToggle.addEventListener('click', function() {
          nav.classList.toggle('active');
      });
});

document.addEventListener('DOMContentLoaded', function() {
    function moveLogo() {
        const logo = document.querySelector('.logo-left');
        const footer = document.querySelector('#footer');

            if (window.innerWidth <= 768) {
                if (!footer.contains(logo)) {
                    footer.appendChild(logo);
                }
            } else {
                const header = document.querySelector('header');
                if (!header.contains(logo)) {
                    header.appendChild(logo);
                }
            }
      }

      moveLogo();
      window.addEventListener('resize', moveLogo);
});
