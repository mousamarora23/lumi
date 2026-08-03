// ===== SWIPER SLIDERS WITH AUTO-SLIDE + FOCUS EFFECT =====

// Function: Sabhi videos ko mute karo + buttons reset karo (Instagram style)
function resetAllVideos() {
    const allVideos = document.querySelectorAll('.video-container video');
    const allSoundBtns = document.querySelectorAll('.sound-btn');
    
    // Saari videos mute karo (hero wali chhod ke - kyunki wo alag hai)
    allVideos.forEach(video => {
        // Sirf reels swiper wali videos mute karo, hero wali nahi
        if (video.closest('.reels-swiper')) {
            video.muted = true;
        }
    });
    
    // Saare sound buttons reset karo (icon wapas muted state me)
    allSoundBtns.forEach(btn => {
        if (btn.closest('.reels-swiper')) {
            btn.classList.remove('active');
            const mIcon = btn.querySelector('.icon-muted');
            const uIcon = btn.querySelector('.icon-unmuted');
            if (mIcon) mIcon.style.display = 'block';
            if (uIcon) uIcon.style.display = 'none';
        }
    });
}

// Reels Swiper (Videos - slower speed)
const reelsSwiper = new Swiper('.reels-swiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    centeredSlides: true,
    centeredSlidesBounds: false,
    grabCursor: true,
    loop: true,
    loopAdditionalSlides: 3,
    watchSlidesProgress: true,
    slideToClickedSlide: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    speed: 800,
    pagination: {
        el: '.reels-swiper .swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    breakpoints: {
        768: { spaceBetween: 30 },
        1024: { spaceBetween: 40 }
    },
    on: {
        slideChangeTransitionStart: function() {
            resetAllVideos();
        },
        slideChange: function() {
            resetAllVideos();
        }
    }
});

// Ads Swiper
new Swiper('.ads-swiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    centeredSlides: true,
    grabCursor: true,
    loop: true,
    loopAdditionalSlides: 2,
    watchSlidesProgress: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    speed: 800,
    slideToClickedSlide: true,
    pagination: {
        el: '.ads-swiper .swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    }
});

// Insights Swiper 1 (Account Growth)
new Swiper('.insights-swiper-1', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    centeredSlides: true,
    grabCursor: true,
    loop: true,
    loopAdditionalSlides: 2,
    watchSlidesProgress: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    speed: 800,
    slideToClickedSlide: true,
    pagination: {
        el: '.pagination-1',
        clickable: true,
        dynamicBullets: true,
    }
});

// Insights Swiper 2 (Top Performing)
new Swiper('.insights-swiper-2', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    centeredSlides: true,
    grabCursor: true,
    loop: true,
    loopAdditionalSlides: 2,
    watchSlidesProgress: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
        reverseDirection: true,
    },
    speed: 800,
    slideToClickedSlide: true,
    pagination: {
        el: '.pagination-2',
        clickable: true,
        dynamicBullets: true,
    }
});

// Clients Swiper
new Swiper('.clients-swiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    centeredSlides: true,
    grabCursor: true,
    loop: true,
    loopAdditionalSlides: 2,
    watchSlidesProgress: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    speed: 800,
    slideToClickedSlide: true,
    pagination: {
        el: '.pagination-clients',
        clickable: true,
        dynamicBullets: true,
    }
});

// ===== FADE-IN ON SCROLL =====
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// ============================================
// ⭐ SOUND TOGGLE (Instagram Style)
// ============================================

const soundButtons = document.querySelectorAll('.sound-btn');
const allVideos = document.querySelectorAll('.video-container video');

// Set default volume to 60% (medium)
allVideos.forEach(video => {
    video.volume = 0.6;
});

soundButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        
        const container = this.closest('.video-container');
        const video = container.querySelector('video');
        const iconMuted = this.querySelector('.icon-muted');
        const iconUnmuted = this.querySelector('.icon-unmuted');
        
        // Agar ye video already unmuted hai → mute karo
        if (!video.muted) {
            video.muted = true;
            iconMuted.style.display = 'block';
            iconUnmuted.style.display = 'none';
            this.classList.remove('active');
        } else {
            // Pehle SABHI videos mute karo
            allVideos.forEach(v => {
                v.muted = true;
            });
            
            // Saare buttons reset karo
            soundButtons.forEach(b => {
                b.classList.remove('active');
                const mIcon = b.querySelector('.icon-muted');
                const uIcon = b.querySelector('.icon-unmuted');
                if (mIcon) mIcon.style.display = 'block';
                if (uIcon) uIcon.style.display = 'none';
            });
            
            // Ab is video ko unmute karo
            video.muted = false;
            video.volume = 0.6;
            iconMuted.style.display = 'none';
            iconUnmuted.style.display = 'block';
            this.classList.add('active');
        }
    });
});