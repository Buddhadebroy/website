jQuery(document).ready(function($) {
    // console.log('Mega Menu script loaded.');

    // Ensure the mega menu displays on hover
    $('.mega-menu-enabled').hover(
        function() {
            // console.log('Hover in: ' + $(this).attr('id'));
            $(this).children('.mega-menu-content').stop(true, true).slideDown();
        },
        function() {
            // console.log('Hover out: ' + $(this).attr('id'));
            $(this).children('.mega-menu-content').stop(true, true).slideUp();
        }
    );
});
