$(function () {
    $('#menu').slicknav({
        label: '',
        brand: "Ayush Rajput",
    });
});

$(document).ready(function () {
    $('.skitter-large').skitter({
        navigation: true,
        dots: false,
        theme: 'clean'
    });
});

$(document).ready(function () {
    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 10,
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
                nav: false
            },
            600: {
                items: 3,
                nav: false
            },
            1000: {
                items: 5,
                nav: false,
                loop: true
            }
        }
    });
});



$(document).ready(function () {
    $(".progress_barHTML").animate({ "width": "88%" }, 1000, function () {
        $(".progress_barCSS2").animate({ "width": "94%" }, 1000, function () {
            $(".progress_barCSS3").animate({ "width": "90%" }, 1000, function () {
                $(".progress_barJavaScript").animate({ "width": "70%" }, 1000, function () {
                    $(".progress_barjQuery").animate({ "width": "65%" }, 1000)
                });
            });
        });
    });
});