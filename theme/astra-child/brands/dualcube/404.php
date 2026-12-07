<?php
get_header();
?>

<div class="custom-404-wrapper">
    <?php
    echo apply_filters(
        'the_content',
        get_post_field('post_content', 4431)
    );
    ?>
</div>

<?php
get_footer();
?>