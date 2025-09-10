document.addEventListener('DOMContentLoaded', () => {
    const textItems = document.querySelectorAll('.text-item');
    const imageItems = document.querySelectorAll('.image-item');
    const imageGallery = document.querySelector('.image-gallery');

    function updateActive(index) {
        textItems.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        imageItems.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
                item.style.transform = 'translateY(0)';
            } else {
                item.classList.remove('active');
                if (i < index) {
                    item.style.transform = 'translateY(-100%)'; // Move up
                } else {
                    item.style.transform = 'translateY(100%)'; // Move down
                }
            }
        });
    }

    textItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            updateActive(index);
        });
    });

    updateActive(0);
});

// TESTIMONIALS
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.testimonial-slide');
    const nextArrow = document.querySelector('.next-arrow');
    const prevArrow = document.querySelector('.prev-arrow');
    let currentSlide = 0;

    document.querySelector('.testimonial-slide:nth-child(1) .testimonial-image').style.backgroundImage = 'url("image/test3.avif")';
    document.querySelector('.testimonial-slide:nth-child(2) .testimonial-image').style.backgroundImage = 'url("image/image-scroll.webp")';
    document.querySelector('.testimonial-slide:nth-child(3) .testimonial-image').style.backgroundImage = 'url("image/test1.avif")';
    function showSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    nextArrow.addEventListener('click', nextSlide);
    prevArrow.addEventListener('click', prevSlide);
    showSlide(currentSlide);
});

// service slider
document.addEventListener('DOMContentLoaded', () => {
    const sliderTrack = document.querySelector('.slider-track');
    const sliderItems = document.querySelectorAll('.slider-item');
    let originalWidth = 0;
    for (let i = 0; i < sliderItems.length / 2; i++) {
        originalWidth += sliderItems[i].offsetWidth;
    }

    sliderTrack.style.animationDuration = `${animationDuration / 1000}s`;

    sliderTrack.addEventListener('mouseenter', () => {
        sliderTrack.style.animationPlayState = 'paused';
    });

    sliderTrack.addEventListener('mouseleave', () => {
        sliderTrack.style.animationPlayState = 'running';
    });
});

// FAQ
document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });
});