$(document).ready(function() {
    window.addEventListener('contextmenu', (event) => { event.preventDefault() });

    var hasShownOrder = false;
    var showPlay = true;

    document.getElementById('play').addEventListener('click', function() {
        window.scrollTo(0, 0);
        $('#play').fadeOut('fast', function() {
            $('#video').prop('muted', false).prop('currentTime', 0).trigger('play');
            $('#container_video').addClass('fullscreen');
            $('body').addClass('noscroll');
            $('#close').fadeIn();
            showPlay = false;
        });
    });

    document.getElementById('open-video').addEventListener('click', function() {
        window.scrollTo(0, 0);
        $('#open-video').fadeOut('fast', function() {
            $('#container_video').addClass('fullscreen');
            $('body').addClass('noscroll');
            $('#close').fadeIn();
            showPlay = false;
            $('#container_video').removeClass('fadeOut');
        });
    });

    $('#video').on('ended', function() {
        $('#play').remove();
        $('#open-video').remove();
        $('#container_video').removeClass('fullscreen');
        $('body').removeClass('noscroll');
        $('#popup').fadeOut();
        $('#close').fadeOut();
        $('#video').fadeOut('fast');
    });

    $('#video').on('timeupdate', function() {
        const currentTime = $(this).prop('currentTime');
        if (!hasShownOrder && currentTime >= 20) {
            hasShownOrder = true;
            $('#order').fadeIn()
        }
    });

    $('#close').on('click', function() {
        $(this).hide()
        $('#container_video').removeClass('fullscreen')
        $('#container_video').addClass('exiting');
        $('body').removeClass('noscroll')
        $('#open-video').fadeIn('fast')
        $('#popup').fadeOut('fast')
    })

});