/* Scripts */

(function ($) {
    "use strict";

    $(window).on('load', function () {
        $('body').addClass('loaded');
    });
    //  Search Help Page COntent Start

    $(document).ready(function () {
        $('input#filtersearch').bind('keyup change', function () {
            if ($(this).val().trim().length !== 0) {

                $('#search-text .search-text-result').show().hide().each(function () {
                    if ($(this).is(':icontains(' + $('input#filtersearch').val() + ')')) {
                        $(".ripple").addClass("d-flex").delay(1000).queue(function (next) {
                            $(this).removeClass("d-flex");
                            next();
                        });
                        $(this).show(500);
                    }
                });
            }
            else {
                $('#search-text .search-text-result').show().hide().each(function () {
                    $(this).show();
                });
            }
        });

        $.expr[':'].icontains = function (obj, index, meta, stack) {
            return (obj.textContent || obj.innerText || jQuery(obj).text() || '').toLowerCase().indexOf(meta[3].toLowerCase()) >= 0;
        };
    });

    $(document).ready(function () {
        $('input#filtersearch1').bind('keyup change', function () {
            if ($(this).val().trim().length !== 0) {

                $('#search-text .search-text-result1').show().hide().each(function () {
                    if ($(this).is(':icontains(' + $('input#filtersearch1').val() + ')')) {
                        $(".ripple").addClass("d-flex").delay(1000).queue(function (next) {
                            $(this).removeClass("d-flex");
                            next();
                        });
                        $(this).show(500);
                    }
                });
            }
            else {
                $('#search-text .search-text-result1').show().hide().each(function () {
                    $(this).show();
                });
            }
        });

        $.expr[':'].icontains = function (obj, index, meta, stack) {
            return (obj.textContent || obj.innerText || jQuery(obj).text() || '').toLowerCase().indexOf(meta[3].toLowerCase()) >= 0;
        };
    });


    /*=========================================================================
        Sticky Header
    =========================================================================*/
    function headerHeight() {
        var height = $("#header").height();
        $('.header-height').css('height', height + 'px');
    }

    $(function () {
        var header = $("#header"),
            yOffset = 0,
            triggerPoint = 80;
        headerHeight();
        $(window).resize(headerHeight);
        $(window).on('scroll', function () {
            yOffset = $(window).scrollTop();

            if (yOffset >= triggerPoint) {
                header.addClass("navbar-fixed-top animated slideInDown");
                $('.slicknav_nav').css('display', 'none');

            } else {
                header.removeClass("navbar-fixed-top animated slideInDown");
            }

        });
    });



    let currentHeroSlide = 0;
    const totalHeroSlides = 3;
    let slideInterval;
    const slideDuration = 5000; // 5 seconds per slide

    function switchHeroSlide(index) {
        currentHeroSlide = index;

        // Smooth Mockup Transition
        const slides = document.querySelectorAll('.app-screen-img');
        slides.forEach((slide, i) => {
            slide.classList.toggle('active-slide', i === index);
        });

        // Toggle Floating Glass Cards
        const cards = document.querySelectorAll('.float-card');
        cards.forEach(card => {
            const forSlide = parseInt(card.getAttribute('data-for-slide'));
            card.classList.toggle('active-card', forSlide === index);
        });

        // Reset and Animate Progress Pills
        const pills = document.querySelectorAll('.progress-pill');
        pills.forEach((pill, i) => {
            pill.classList.remove('active');
            // Hack to restart CSS animation instantly
            void pill.offsetWidth;
            if (i === index) {
                pill.classList.add('active');
            }
        });

        // Reset the auto-play timer if user clicks manually
        resetInterval();
    }

    function nextSlide() {
        let next = (currentHeroSlide + 1) % totalHeroSlides;
        switchHeroSlide(next);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, slideDuration);
    }

    // Start the loop on load
    resetInterval();


    let currentOrbitSlide = 0;
    const totalOrbitSlides = 4; // Updated from 3 to 4
    let orbitInterval;
    const orbitDuration = 5000;

    function activateOrbitFeature(index) {
        currentOrbitSlide = index;

        // 1. Update Triggers
        const triggers = document.querySelectorAll('.feature-trigger');
        triggers.forEach((trigger, i) => {
            trigger.classList.remove('active');
            const progressBar = trigger.querySelector('.trigger-progress-bar');
            if (progressBar) {
                progressBar.style.transition = 'none';
                progressBar.style.width = '0%';
            }

            if (i === index) {
                trigger.classList.add('active');
                setTimeout(() => {
                    if (progressBar) {
                        progressBar.style.transition = `width ${orbitDuration}ms linear`;
                        progressBar.style.width = '100%';
                    }
                }, 50);
            }
        });

        // 2. Update Phone Images
        const screens = document.querySelectorAll('.hub-screen');
        screens.forEach((screen, i) => {
            screen.classList.toggle('active-screen', i === index);
        });

        // 3. Update Orbit Pills
        const pills = document.querySelectorAll('.orbit-pill');
        pills.forEach(pill => {
            const linkedFeatures = pill.getAttribute('data-link').split(',');
            if (linkedFeatures.includes(index.toString())) {
                pill.classList.add('pill-active');
            } else {
                pill.classList.remove('pill-active');
            }
        });

        resetOrbitInterval();
    }

    function nextOrbitSlide() {
        let next = (currentOrbitSlide + 1) % totalOrbitSlides;
        activateOrbitFeature(next);
    }

    function resetOrbitInterval() {
        clearInterval(orbitInterval);
        orbitInterval = setInterval(nextOrbitSlide, orbitDuration);
    }

    document.addEventListener('DOMContentLoaded', () => {
        activateOrbitFeature(0);
    });

    /* =========================================================================
       FEATURE MODAL LOGIC (Globally Scoped)
    ========================================================================= */

    window.openFeatureModal = function (cardElement) {
        // 1. Get the data from the clicked card
        const title = cardElement.getAttribute('data-title');
        const desc = cardElement.getAttribute('data-desc');
        const imageSrc = cardElement.getAttribute('data-image');

        // 2. Inject the data into the Modal
        document.getElementById('modalDynamicTitle').innerText = title;
        document.getElementById('modalDynamicDesc').innerText = desc;
        document.getElementById('modalDynamicImg').src = imageSrc;

        // 3. Open the Modal & Lock body scroll
        document.getElementById('featureModalOverlay').classList.add('modal-active');
        document.body.style.overflow = 'hidden';
    };

    window.closeFeatureModal = function () {
        // 1. Close Modal & Unlock body scroll
        document.getElementById('featureModalOverlay').classList.remove('modal-active');
        document.body.style.overflow = 'auto';
    };

    // Close modal if user clicks the blurred background outside the box
    document.addEventListener('DOMContentLoaded', () => {
        const overlay = document.getElementById('featureModalOverlay');
        if (overlay) {
            overlay.addEventListener('click', function (e) {
                if (e.target === this) {
                    window.closeFeatureModal();
                }
            });
        }
    });

    /* =========================================================================
       HOLOGRAPHIC PILLAR ACCORDION LOGIC (Mobile Only)
    ========================================================================= */
    document.addEventListener("DOMContentLoaded", () => {
        const pillars = document.querySelectorAll('.gmi-pillar');

        pillars.forEach(pillar => {
            pillar.addEventListener('click', function () {
                // Only fire the accordion logic on mobile/tablet viewports
                if (window.innerWidth <= 991) {
                    // If tapped pillar is already open, close it
                    if (this.classList.contains('active-pillar')) {
                        this.classList.remove('active-pillar');
                    } else {
                        // Otherwise, shut all other pillars...
                        pillars.forEach(p => p.classList.remove('active-pillar'));
                        // ...and open the tapped one
                        this.classList.add('active-pillar');
                    }
                }
            });
        });
    });

    /*=========================================================================
            WhatsApp Command Center Logic
        =========================================================================*/
    $(document).ready(function () {
        // 1. Toggle Panel (Requires id="gmiEnqTriggerBtn" on trigger and id="gmiEnqCloseBtn" on close button)
        $('#gmiEnqTriggerBtn, #gmiEnqCloseBtn').on('click', function () {
            $('#gmiEnquiryPanel').toggleClass('active');
        });

        // 2. Intercept Form and Redirect to WhatsApp
        $('#gmiWhatsAppForm').on('submit', function (event) {
            event.preventDefault(); // Stop page reload

            // REPLACE WITH ACTUAL NUMBER (Include Country Code, no '+')
            const CLIENT_WHATSAPP_NUMBER = '917799203040';

            // Grab values using jQuery
            const type = $('#wq_type').val();
            const name = $('#wq_name').val();
            const phone = $('#wq_phone').val();
            const purpose = $('#wq_purpose').val();
            const email = $('#wq_email').val();
            const message = $('#wq_message').val();

            // Construct the WhatsApp Message
            let waText = `*New Website Enquiry* 🚀\n\n`;
            waText += `*Type:* ${type}\n`;
            waText += `*Name:* ${name}\n`;
            waText += `*Phone:* ${phone}\n`;
            waText += `*Email:* ${email}\n`;
            waText += `*Purpose:* ${purpose}\n\n`;
            waText += `*Message:*\n${message}`;

            // URL Encode the text
            const encodedText = encodeURIComponent(waText);
            const whatsappURL = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodedText}`;

            // Open WhatsApp
            window.open(whatsappURL, '_blank');

            // Close panel and clear form
            $('#gmiEnquiryPanel').removeClass('active');
            this.reset();
        });
    });

    /*=========================================================================
        Mobile Menu
    =========================================================================*/
    $('.menu-wrap ul.nav').slicknav({
        prependTo: '.header-section .navbar',
        label: '',
        allowParentLinks: true,
        closeOnClick: true
    });
    function show_enquiry_form() {
        $('.ftco_enquiry_warp').show();
        $('.slicknav_nav').css('display', 'none');
    }
    /*=========================================================================
        Button Style
    =========================================================================*/
    $('.default-btn, .anim-btn').on('mouseenter', function (e) {
        var parentOffset = $(this).offset(),
            relX = e.pageX - parentOffset.left,
            relY = e.pageY - parentOffset.top;
        $(this).find('span').css({ top: relY, left: relX })
    }).on('mouseout', function (e) {
        var parentOffset = $(this).offset(),
            relX = e.pageX - parentOffset.left,
            relY = e.pageY - parentOffset.top;
        $(this).find('span').css({ top: relY, left: relX })
    });

    /*=========================================================================
        Screenshot Carousel
    =========================================================================*/
    $('#screenshot-carousel').owlCarousel({
        loop: true,
        margin: 15,
        autoplay: true,
        smartSpeed: 500,
        nav: true,
        navText: ['<i class="fas fa-arrow-left"></i>', '<i class="fas fa-arrow-right"></i>'],
        dots: false,
        responsive: {
            0: {
                items: 1
            },
            580: {
                items: 2,
            },
            768: {
                items: 2,
            },
            992: {
                items: 3,
            }
        }
    });

    /*=========================================================================
        Testimonial Carousel
    =========================================================================*/
    $('#testimonial-carousel').owlCarousel({
        loop: true,
        margin: 15,
        autoplay: false,
        smartSpeed: 500,
        nav: true,
        navText: ['<i class="fas fa-arrow-left"></i>', '<i class="fas fa-arrow-right"></i>'],
        dots: false,
        responsive: {
            0: {
                items: 1
            },
            580: {
                items: 1,
            },
            768: {
                items: 2,
            },
            992: {
                items: 3,
            }
        }
    });

    /*=========================================================================
        Testimonial Carousel 2
    =========================================================================*/
    $('#testimonial-carousel-2').owlCarousel({
        loop: true,
        margin: 10,
        center: false,
        autoplay: true,
        smartSpeed: 500,
        nav: true,
        navText: ['<i class="fas fa-arrow-left"></i>', '<i class="fas fa-arrow-right"></i>'],
        dots: false,
        responsive: {
            0: {
                items: 1
            },
            480: {
                items: 1,
            },
            768: {
                items: 1,
            },
            992: {
                items: 1,
            }
        }
    });

    /*=========================================================================
        Sponsor Carousel
    =========================================================================*/
    $('#sponsor-carousel').owlCarousel({
        loop: true,
        margin: 15,
        center: false,
        autoplay: true,
        smartSpeed: 500,
        nav: false,
        navText: ['<i class="fas fa-arrow-left"></i>', '<i class="fas fa-arrow-right"></i>'],
        dots: false,
        responsive: {
            0: {
                items: 2
            },
            480: {
                items: 3,
            },
            768: {
                items: 3,
            },
            992: {
                items: 6,
            }
        }
    });

    /*=========================================================================
        Odometer JS
    =========================================================================*/
    $('.odometer').waypoint(
        function () {
            var odo = $(".odometer");
            odo.each(function () {
                var countNumber = $(this).attr("data-count");
                $(this).html(countNumber);
            });
        },
        {
            offset: "80%",
            triggerOnce: true
        }
    );

    /*=========================================================================
        Faq Accordion
    =========================================================================*/
    $('.collapse').on('shown.bs.collapse', function () {
        $(".collapse.show").parent().addClass('active-acc');
    });
    $('.collapse').on('hidden.bs.collapse', function () {
        $(".collapse").parent().removeClass('active-acc');
    });
    $('.acc-item h5 a').click(function (e) {
        $(this).closest(".acc-item").siblings().removeClass('active-acc');
        $(this).closest(".acc-item").toggleClass('active-acc');
        $(this).animate({ scrollTop: $(this).offset().top }, 200)
    });
    // $('.active-acc h5 a').click(function(e){
    //     $(this).closest(".acc-item").removeClass('active-acc');
    //         event.stopPropagation();
    //         $(this).toggleClass('mm-active').siblings().removeClass('mm-active');
    //         $(this).siblings().children(".mm-collapse").removeClass('mm-show');
    //         $(this).children(".mm-collapse").toggleClass('mm-show');
    // });        
    /*=========================================================================
        Initialize smoothscroll plugin
    =========================================================================*/
    smoothScroll.init({
        offset: 60
    });

    /*=========================================================================
        Scroll To Top
    =========================================================================*/
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 100) {
            $('#scroll-to-top').fadeIn();
        } else {
            $('#scroll-to-top').fadeOut();
        }
    });

    /*=========================================================================
        VenoBox
    =========================================================================*/
    $('.lightbox').venobox({
        numeratio: true,
        infinigall: true,
        share: ['facebook', 'twitter', 'pinterest']
    });

    /*=========================================================================
        WOW Active
    =========================================================================*/
    new WOW().init();

    /*=========================================================================
        MAILCHIMP
    =========================================================================*/

    if ($('.subscribe_form').length > 0) {
        /*  MAILCHIMP  */
        $('.subscribe_form').ajaxChimp({
            language: 'es',
            callback: mailchimpCallback,
            url: "//alexatheme.us14.list-manage.com/subscribe/post?u=48e55a88ece7641124b31a029&amp;id=361ec5b369"
        });
    }

    function mailchimpCallback(resp) {
        if (resp.result === 'success') {
            $('#subscribe-result').addClass('subs-result');
            $('.subscription-success').text(resp.msg).fadeIn();
            $('.subscription-error').fadeOut();

        } else if (resp.result === 'error') {
            $('#subscribe-result').addClass('subs-result');
            $('.subscription-error').text(resp.msg).fadeIn();
        }
    }
    // $.ajaxChimp.translations.es = {
    //     'submit': 'Submitting...',
    //     0: 'We have sent you a confirmation email',
    //     1: 'Please enter your email',
    //     2: 'An email address must contain a single @',
    //     3: 'The domain portion of the email address is invalid (the portion after the @: )',
    //     4: 'The username portion of the email address is invalid (the portion before the @: )',
    //     5: 'This email address looks fake or invalid. Please enter a real email address'
    // };

    // Get Current Year
    var currentYear = new Date().getFullYear();
    $('#currentYear').append(currentYear);

})(jQuery);