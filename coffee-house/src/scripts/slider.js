export const showSlider = () => {
   const slider = document.querySelector('.slider');
   const slidesContainer = slider.querySelector('.slider__slides');
   const slides = slider.querySelectorAll('.slide');
   const progressBar = document.querySelector('.slider-indicators');
   const progressBarFills = progressBar.querySelectorAll('.indicator--fill');
   const prevButton = slider.querySelector('.slider__prev');
   const nextButton = slider.querySelector('.slider__next');

   const TIME = 6000;
   let currentSlide = 0;
   let intervalId;
   let x1 = null;
   let y1 = null;

   const changeProgressBar = () => {
      progressBarFills.forEach((bar, index) => {
         if (index === currentSlide) {
            bar.style.width = '40px';
            bar.style.transition = `all ${TIME}ms linear`;
         } else if (index !== currentSlide) {
            bar.style.width = '0';
            bar.style.transition = 'all .2s linear';
         }
      });
   };

   const changeSlide = (index) => {
      slides.forEach(slide => {
         slide.style.transform = `translateX(-${index * 100}%)`;
      });

      changeProgressBar();
   };

   const showNextSlide = () => {
      if (currentSlide < 2) {
         currentSlide += 1;
      } else {
         currentSlide = 0;
      }

      changeSlide(currentSlide);
   };

   const showPrevSlide = () => {
      if (currentSlide > 0) {
         currentSlide -= 1;
      } else {
         currentSlide = slides.length - 1;
      }

      changeSlide(currentSlide);
   };

   const stopCarousel = () => {
      clearInterval(intervalId);
   };

   const startCarousel = (time) => {
      if (time === TIME) {
         intervalId = setInterval(() => {
            showNextSlide();
         }, time);
      } else if (time < TIME) {
         intervalId = setInterval(() => {
            showNextSlide();
            stopCarousel();
            startCarousel(TIME);
         }, time);
      }
   };

   const handleMouseDown = (event) => {
      x1 = event.clientX;
      y1 = event.clientY;
   };

   const handleMouseUp = (event) => {
      if (!x1 || !y1) return false;

      let x2 = event.clientX;
      let y2 = event.clientY;

      let xDiff = x2 - x1 - 40;
      let yDiff = y2 - y1 - 40;

      if (Math.abs(xDiff) > Math.abs(yDiff)) {
         if (xDiff > 0) {
            showPrevSlide();
         } else {
            showNextSlide();
         }
      } else {
         return false;
      }

      x1 = null;
      y1 = null;
   };

   const handleTouchStart = (event) => {
      event.preventDefault();

      const firstTouch = event.touches[0];
      x1 = firstTouch.clientX;
      y1 = firstTouch.clientY;
   };

   const handleTouchEnd = (event) => {
      event.preventDefault();

      const endTouch = event.changedTouches[0];

      if (!x1 || !y1) return false;

      let x2 = endTouch.clientX;
      let y2 = endTouch.clientY;

      let xDiff = x2 - x1 - 40;
      let yDiff = y2 - y1 - 40;

      if (Math.abs(xDiff) > Math.abs(yDiff)) {
         if (xDiff > 0) {
            stopCarousel();
            showPrevSlide();
            startCarousel(TIME);
         } else {
            stopCarousel();
            showNextSlide();
            startCarousel(TIME);
         }
      } else {
         return false;
      }

      x1 = null;
      y1 = null;
   };

   setTimeout(changeProgressBar, 0);

   startCarousel(TIME);

   //----event listeners----

   nextButton.addEventListener('click', () => {
      stopCarousel();
      showNextSlide();
      startCarousel(TIME);
   });

   prevButton.addEventListener('click', () => {
      stopCarousel();
      showPrevSlide();
      startCarousel(TIME);
   });

   slides.forEach((slide) => {
      let transitionNew;

      slide.addEventListener('pointerenter', () => {
         let widthEl = progressBarFills[currentSlide].clientWidth;
         transitionNew = TIME - widthEl * TIME / 40;

         stopCarousel();
         progressBarFills[currentSlide].style.width = `${widthEl}px`;

      });

      slide.addEventListener('pointerleave', () => {
         progressBarFills[currentSlide].style.width = '40px';
         progressBarFills[currentSlide].style.transition = `all ${transitionNew}ms linear`;

         startCarousel(TIME - progressBarFills[currentSlide].clientWidth * TIME / 40);
      });
   });

   slidesContainer.addEventListener('mousedown', handleMouseDown);
   slidesContainer.addEventListener('mouseup', handleMouseUp);
   slidesContainer.addEventListener('touchstart', handleTouchStart);
   slidesContainer.addEventListener('touchend', handleTouchEnd);
};