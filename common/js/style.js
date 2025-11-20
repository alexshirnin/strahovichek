$(document).ready(function () {
    menuTop();
    menuHeight();
    menuDropdown();
    phoneMask();
    selectTabs();
    scrollTop();
    topSlider();
    advantagesSlider();
    offersSlider();
    informationSlider();
    accordionListing();
    mainAboutSlider();
    servicesSlider();
    aboutAdvantagesSlider();
    newsFilter();
    attachFile();
    calendarInint();
    tooltipInint();
    formLabelTransform();
    addDriver();
    swimmingButton();
    ratingStatic();
    ratingActions();
    insurerAccordion();
    mortgageFilter();
    stickyNumberMobile();
    partnersSlider();

    $('.selectpicker').length ? $('.selectpicker').selectpicker() : false;
    $('#wrapMap').length ? mapHolder() : false;
    $('input[type="range"]').length ? rangeSlider() : false ;


    $(window).on('resize', function(){
        menuHeight();
        advantagesSlider();
        offersSlider();
        informationSlider();
        mainAboutSlider();
        aboutAdvantagesSlider();
        swimmingButton();
    }).trigger('resize');

})// ready

$(window).on('load', function(){
    menuHeight();

}).trigger('load');//load


$(window).scroll(function() {
    if ($(this).scrollTop() > 200) {
        $('.toTop').addClass('active');
    } else {
        $('.toTop').removeClass('active');
    }

    swimmingButton();
});//scroll

function stickyNumberMobile() {
    let sectionHeight = $('.section-top').innerHeight();
    $(window).scroll(function() {
        if ($(this).scrollTop() > sectionHeight - 100) {
            $('.mobile-sticky-form').addClass('active');
        } else {
            $('.mobile-sticky-form').removeClass('active');
        }
    })
}

function menuTop(){
    let menu = $('.menu-top--nav');
    let menuLink = $('.menu-top--nav-links-link');
    let menuBtn = $('.js-mob-btn');
    let btnOpen = $('.js-mob-btn .menu-open');
    let btnClose = $('.js-mob-btn .menu-close');
    btnOpen.addClass('active');

    function menuShow(){
        btnOpen.removeClass('active');
        menu.addClass('active');
        btnClose.addClass('active');
        $('body').addClass('menu-show');
    }
    function menuHide(){
        btnOpen.addClass('active');
        menu.removeClass('active');
        btnClose.removeClass('active');
        $('body').removeClass('menu-show');
    }

    menuBtn.click(function (){
        if(btnOpen.hasClass('active')){
            menuShow();
        } else {
            menuHide();
        }
    });

    menuLink.click(function (){
        menuHide();
    });

    $(document).mouseup( function(e){
        var div = $( ".menu-top--nav-overlay" );
        if ( div.is(e.target) && div.has(e.target).length === 0 ) {
            menuHide();
        }
    });
}
function menuHeight(){
    if($(window).width() > 1366) {
        $(window).scroll(function () {
            if ($(window).scrollTop() >= 200) {
                $('.menu-top').addClass('menu-shrink');
            } else {
                $('.menu-top').removeClass('menu-shrink');
            }
        });
    }
}
function menuDropdown(){
    let menuDrop = $('.js-menu-drop');
    menuDrop.click(function () {
        if ($(this).hasClass('active')) {
            $(this).removeClass('active');
        } else {
            menuDrop.removeClass('active');
            $(this).addClass('active');
        }
    });


    $(document).mouseup( function(e){
        if ( !menuDrop.is(e.target) && menuDrop.has(e.target).length === 0 ) {
            menuDrop.removeClass('active');
        }
    });
}
function phoneMask() {
    $('input[type="tel"]').on('input', function() {
        const phone = $(this).val().replace(/\D/g, '').substring(0, 11);
        const countryCode = phone.substring(0, 1);
        const areaCode = phone.substring(1, 4);
        const areaPhone1 = phone.substring(4, 7);
        const areaPhone2 = phone.substring(7, 9);
        const areaPhone3 = phone.substring(9, 11);

        let formattedPhone = '';

        if (countryCode === '9') {
            formattedPhone = '+7 (9';
        } else if (countryCode >= '0' && countryCode <= '8') {
            formattedPhone = '+7';
        } else {
            formattedPhone = '+' + countryCode;
        }

        if (phone.length > 1) {
            formattedPhone += ` (${areaCode}`;
        }

        if (phone.length > 4) {
            formattedPhone += `) ${areaPhone1}`;
        }

        if (phone.length > 7) {
            formattedPhone += `-${areaPhone2}`;
        }

        if (phone.length > 9) {
            formattedPhone += `-${areaPhone3}`;
        }

        $(this).val(formattedPhone);
    });
}
function selectTabs(){
    $('.js-nav-tabs .nav-link').each(function (i){
        let tabNumber = i+1;
        $(this).attr('data-number', tabNumber)

        $(this).on('click', function (){
            $(this).parents('.js-nav-tabs').attr('data-select', tabNumber)
        });
    });
}
function scrollTop() {
    $('.toTop').click(function() {
        $("html, body").animate({
            scrollTop:0
        },500);
    })
}
// start маска ввода номера автомобиля
function carNumber(input) {
    let value = input.value.toUpperCase();
    let formattedValue = '';

    for (let i = 0; i < value.length; i++) {
        if (i === 0) {
            if (/^[A-ZА-Я]$/.test(value[i])) {
                formattedValue += value[i] + ' ';
            }
        } else if (i >= 2 && i <= 4) {
            if (/^\d$/.test(value[i])) {
                formattedValue += value[i];
                if (i === 4) {
                    formattedValue += ' ';
                }
            }
        } else if (i === 6 || i === 7) {
            if (/^[A-ZА-Я]$/.test(value[i])) {
                formattedValue += value[i];
            }
        }
    }

    input.value = formattedValue;
}
function handleBackspace(event) {
    if (event.key === 'Backspace') {
        let input = document.querySelector('.car-number--input.input01');
        let value = input.value;

        if (value[value.length - 2] === ' ') {
            input.value = value.substring(0, value.length - 3) + value[value.length - 1];
            carNumber(input);
            event.preventDefault();
        }
    }
}
function carRegion(input) {
    let value = input.value;
    if (value.length > 3) {
        input.value = value.slice(0, 3);
    }
}
// end маска ввода номера автомобиля


function topSlider(){
    $('.section-top--slider').owlCarousel({
        loop: true,
        nav: true,
        dots: true,
        autoplay:false,
        items: 1,
        margin: 5,
        navText: [
            '<svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                '<circle cx="44" cy="44" r="44" fill="white"/>\n' +
                '<path d="M58.3536 44.3536C58.5488 44.1583 58.5488 43.8417 58.3536 43.6464L55.1716 40.4645C54.9763 40.2692 54.6597 40.2692 54.4645 40.4645C54.2692 40.6597 54.2692 40.9763 54.4645 41.1716L57.2929 44L54.4645 46.8284C54.2692 47.0237 54.2692 47.3403 54.4645 47.5355C54.6597 47.7308 54.9763 47.7308 55.1716 47.5355L58.3536 44.3536ZM29 44.5H58V43.5H29V44.5Z" fill="black"/>\n' +
            '</svg>\n',
            '<svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                '<circle cx="44" cy="44" r="44" fill="white"/>\n' +
                '<path d="M58.3536 44.3536C58.5488 44.1583 58.5488 43.8417 58.3536 43.6464L55.1716 40.4645C54.9763 40.2692 54.6597 40.2692 54.4645 40.4645C54.2692 40.6597 54.2692 40.9763 54.4645 41.1716L57.2929 44L54.4645 46.8284C54.2692 47.0237 54.2692 47.3403 54.4645 47.5355C54.6597 47.7308 54.9763 47.7308 55.1716 47.5355L58.3536 44.3536ZM29 44.5H58V43.5H29V44.5Z" fill="black"/>\n' +
            '</svg>\n',
        ],
    });
}
function advantagesSlider(){
    if($(window).width() > 577) {
        $('.advantages-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.advantages-slider').owlCarousel({
            loop: true,
            margin: 0,
            stagePadding: 50,
            nav: false,
            dots: false,
            autoplay:false,
            items: 1,
        });
    }
}
function offersSlider(){
    $('.offers-slider').owlCarousel({
        loop: true,
        nav: false,
        dots: true,
        autoplay:false,
        autoWidth:true,
        responsive:{
            0:{
                stagePadding: 0,
                items: 1,
                margin: 10,
            },
            380:{
                stagePadding: 15,
                items: 1,
                margin: 10,
            },
            420:{
                stagePadding: 30,
                items: 1,
                margin: 20,
            },
            767:{
                stagePadding: 50,
                items: 1,
                margin: 20,
            },
            991:{
                stagePadding: 0,
                items: 2,
                margin: 20,
            },
            1199:{
                stagePadding: 0,
                items: 3,
                margin: 20,
            }
        }
    });
}
function informationSlider(){
    if($(window).width() > 991) {
        $('.information-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.information-slider').owlCarousel({
            loop: true,
            margin: 0,
            nav: false,
            dots: false,
            autoplay:false,

            responsive:{
                0:{
                    stagePadding: 15,
                    items: 1,
                },
                420:{
                    stagePadding: 30,
                    items: 1,
                },
                767:{
                    stagePadding: 50,
                    items: 2,
                }

            }
        });
    }
}
function mainAboutSlider(){
    if($(window).width() > 577) {
        $('.main-about-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.main-about-slider').owlCarousel({
            loop: true,
            margin: 10,
            nav: false,
            dots: false,
            autoplay:false,
            responsive:{
                0:{
                    stagePadding: 40,
                    items: 1,
                },
                420:{
                    stagePadding: 60,
                    items: 1,
                },
            }
        });
    }
}

function accordionListing() {
    $('.convenience-accordion .accordion-button').each(function (i){
        let number = i+1;
        if(number<10) {
            $(this).prepend('<span class="accordion-button--number">0' + number + '</span>')
        } else {
            $(this).prepend('<span class="accordion-button--number">' + number + '</span>')
        }
    });
}

function servicesSlider(){
    $('.section-top--slider').owlCarousel({
        loop: true,
        nav: true,
        dots: false,
        autoplay:false,
        navText: [
            '<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                '<circle cx="25" cy="25" r="24" transform="rotate(-180 25 25)" fill="white" stroke="#D8DCE7" stroke-width="2"/>\n' +
                '<path d="M30.5 24.134C31.1667 24.5189 31.1667 25.4811 30.5 25.866L23 30.1962C22.3333 30.5811 21.5 30.0999 21.5 29.3301V20.6699C21.5 19.9001 22.3333 19.4189 23 19.8038L30.5 24.134Z" fill="#D8DCE7"/>\n' +
            '</svg>\n',
            '<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                '<circle cx="25" cy="25" r="24" transform="rotate(-180 25 25)" fill="white" stroke="#D8DCE7" stroke-width="2"/>\n' +
                '<path d="M30.5 24.134C31.1667 24.5189 31.1667 25.4811 30.5 25.866L23 30.1962C22.3333 30.5811 21.5 30.0999 21.5 29.3301V20.6699C21.5 19.9001 22.3333 19.4189 23 19.8038L30.5 24.134Z" fill="#D8DCE7"/>\n' +
            '</svg>\n'
        ],
        responsive:{
            0:{
                stagePadding: 50,
                items: 1,
                margin: 10,
                nav: false,
            },
            576:{
                stagePadding: 75,
                items: 1,
                margin: 20,
            },
            767:{
                stagePadding: 100,
                items: 1,
                margin: 20,
            },
            991:{
                stagePadding: 75,
                items: 2,
                margin: 20,
            },
            1199:{
                stagePadding: 100,
                items: 2,
                margin: 20,
            },
            1399:{
                stagePadding: 150,
                items: 2,
                margin: 20,
            }
        }
    });
}
function aboutAdvantagesSlider(){
    if($(window).width() > 576) {
        $('.about-advantages--slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.about-advantages--slider').owlCarousel({
            loop: true,
            nav: false,
            dots: false,
            autoplay:false,
            margin: 10,
            responsive:{
                0:{
                    stagePadding: 15,
                    items: 1,
                },
                420:{
                    stagePadding: 30,
                    items: 1,
                },
            }
        });
    }
}
function newsFilter(){
    let filterAll = $('.news-filter--point[data-filter="all"]');

    $('.news-filter--point').click(function (){
        let thisData = $(this).data('filter');
        if (thisData === 'all'){
            $('.news-filter--point').removeClass('active')
            $(this).addClass('active');
        } else {
            filterAll.removeClass('active')
            $(this).toggleClass('active');
        }

        $('.news-filter--point.active').length < 1 ? filterAll.addClass('active') : false
    })
}

function attachFile(){
    $('input[type=file]').on('change', function(){
        let file = this.files[0];
        $('.js-file-name').html(file.name);
    });
}

function mapHolder() {
// создаём элемент <div>, который будем перемещать вместе с указателем мыши пользователя
    let mapTitle = document.createElement('div');
    mapTitle.className = 'mapTitle';
// вписываем нужный нам текст внутрь элемента
    mapTitle.textContent = 'Для активации карты нажмите на неё';
// добавляем элемент с подсказкой последним элементов внутрь нашего <div> с id wrapMap
    wrapMap.appendChild(mapTitle);
// по клику на карту
    wrapMap.onclick = function () {
        // убираем атрибут "style", в котором прописано свойство "pointer-events"
        this.children[0].removeAttribute('style');
        // удаляем элемент с интерактивной подсказкой
        mapTitle.parentElement.removeChild(mapTitle);
    }
// по движению мыши в области карты
    wrapMap.onmousemove = function (event) {
        // показываем подсказку
        mapTitle.style.display = 'block';
        // двигаем подсказку по области карты вместе с мышкой пользователя
        if (event.offsetY > 10) mapTitle.style.top = event.offsetY + 20 + 'px';
        if (event.offsetX > 10) mapTitle.style.left = event.offsetX + 20 + 'px';
    }
// при уходе указателя мыши с области карты
    wrapMap.onmouseleave = function () {
        // прячем подсказку
        mapTitle.style.display = 'none';
    }
}

// form
function calendarInint() {
    $('.datepicker').datepicker({
        format: "dd.mm.yyyy",
        orientation: "bottom",
    });
}
function tooltipInint() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });
}
function formLabelTransform(){
    $('.form-input input').on('change keyup', function (){
        if ($(this).val().length) {
            $(this).parents('.form-input').addClass('not-empty');
        } else {
            $(this).parents('.form-input').removeClass('not-empty');
        }
    });

    $('.selectpicker').change(function () {
        if($(this).find('.filter-option-inner-inner').html() !== '&nbsp;') {
            $(this).parents('.form-input').addClass('not-empty');
        } else {
            $(this).parents('.form-input').removeClass('not-empty');
        }
    });
}
function addDriver() {
    let copiedBlock =  $('.js-copy-block');
    $('.js-number').text('1')

    $('.js-add-driver').click(function (){
        let clone = copiedBlock.clone();
        let radioName = clone.find('input[type=radio]').attr('name');
        clone.find('input').val('');
        clone.find('input[type=checkbox]').prop('checked',false);
        clone.find('input[type=radio]').prop('checked',false).attr('name',radioName + $('.add-driver').length + 5);
        clone.find('.form-input.not-empty').removeClass('not-empty');
        clone.insertAfter('.add-driver:last-child').removeClass('js-copy-block').find('.js-number').text($('.add-driver').length);

        // обязательно инициализировать после клонирования
        formLabelTransform();
        calendarInint();
        tooltipInint();
    })
}

function swimmingButton() {
    let scrollTop = $(window).scrollTop(),
        elementOffset = $('.footer').offset().top,
        distance = (elementOffset - scrollTop),
        button = $('.calculate-button'),
        footerHeight = $('.footer').outerHeight(),
        buttonHeight = button.outerHeight(),
        distanceHeight = footerHeight + buttonHeight + 120;

    if ( $(window).width() > 1200) {
        if (distance <= distanceHeight) {
            button.addClass('stop');
        } else {
            button.removeClass('stop');
        }

        // настройки кнопки для formKASKO-step4
        if (scrollTop > 500) {
            $('.choice-company--item + .form-insurance .calculate-button:not(.stop)').css({
                'top': 375,
                'transition': '0.25s'
            })
        } else {
            $('.choice-company--item + .form-insurance .calculate-button').css({
                'top': 685,
                'transition': '0.25s'
            })
        }
    }
}

function rangeSlider() {
    function formatNumberWithCommas(number) {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }
    let range = $('.range_box input');
    let minPrice = range.attr('min');
    let maxPrice = range.attr('max');
    const formattedMinPrice = formatNumberWithCommas(minPrice);
    const formattedMaxPrice = formatNumberWithCommas(maxPrice);
    $('.range_box').append('' +
        '<div class="rangePrice">' +
        '<span class="rangePriceMin">' + formattedMinPrice + ' <i class="ruble">₽</i></span>' +
        '<span class="rangePriceMax">'+ formattedMaxPrice +' <i class="ruble">₽</i></span>' +
        '</div>'
    )
    range.on('mousemove input', function() {
        const value = $(this).val();
        const formattedValue = formatNumberWithCommas(value);
        $(this).closest('.range_box').find('.rangeValue').html(formattedValue);
    });
}
// form


function ratingStatic(){
    $('.rating-stars--static input').prop('disabled', true);

    $('.rating-group').each(function (i){
        let count = i +1;
        $(this).attr('data-card', count);
        $(this).find('.rating__input').attr('name', 'rating_' + count)
        $(this).find('.rating__input').parents('.rating__label').removeClass('active');
        $(this).find('.rating__input:checked').parents('.rating__label').addClass('active');
    });

    $('.rating__input').on('change', function (){
        $(this).parents('.rating-group').each(function (){
            $(this).find('.rating__input').parents('.rating__label').removeClass('active');
            $(this).find('.rating__input:checked').parents('.rating__label').addClass('active');
        });
    });
}

function ratingActions(){
    let passed = $('.js-form-rating--quiz .form-rating--quiz-passed');
    let failed = $('.js-form-rating--quiz .form-rating--quiz-failed');
    passed.hide();
    failed.hide();

    $('.form-rating .js-rating-actions input').on('change', function (){
        if($(this).attr('id') === 'star-5'){
            passed.slideDown().addClass('active');
            failed.slideUp().removeClass('active');
        } else {
            failed.slideDown().addClass('active');
            passed.slideUp().removeClass('active');
        }
        $('.rating-modal--icon').addClass('active')
    });
}

function insurerAccordion(){
    $('.choice-company .js-opened-desk').click(function (){
        $(this).toggleClass('active');
        $(this).parents('.choice-company--point-body').find('.js-show-desk').slideToggle();
    })
    $('.choice-company .js-opened-mob').click(function (){
        $(this).toggleClass('active');
        $(this).parents('.choice-company--point').find('.choice-company--point-body').toggleClass('active').find('.js-show-mob').slideToggle();
        $(this).parents('.choice-company--point').find('.choice-company--point-button').toggleClass('active');
    })
}


function mortgageFilter(){
    let mortgageButton = $('.js-mortgage-filter--button');
    mortgageButton.click(function (){
        mortgageButton.removeClass('active');
        $(this).addClass('active');
    })
}

function partnersSlider(){
    $('.partners-slider').owlCarousel({
        loop: true,
        margin: 0,
        nav: false,
        dots: false,
        autoplay:false,

        responsive:{
            0:{
                stagePadding: 30,
                items: 2,
                margin: 10,
            },
            420:{
                stagePadding: 30,
                items: 2,
                margin: 15,
            },
            768:{
                stagePadding: 50,
                margin: 20,
                items: 3,
            },
            991:{
                stagePadding: 50,
                margin: 20,
                items: 4,
            },
            1200:{
                stagePadding: 50,
                margin: 25,
                items: 5,
            }

        }
    });
}
