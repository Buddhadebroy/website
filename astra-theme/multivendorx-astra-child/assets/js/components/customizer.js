/* Customizer → MultiVendorX → Create content: run a task when its button is clicked. */
jQuery(function ($) {
  $(document).on('click', '.mvxt-do', function () {
    var $button = $(this), label = $button.val(), task = $button.data('task');
    if (task === 'replace' && !window.confirm(mvxtCustomizer.confirm)) return;
    $button.prop('disabled', true).val(mvxtCustomizer.working);
    $.post(mvxtCustomizer.url, { action: 'mvxt_task', task: task, nonce: mvxtCustomizer.nonce })
      .done(function (r) {
        window.alert(r.success ? r.data : mvxtCustomizer.failed);
        if (r.success) wp.customize.previewer.refresh();
      })
      .fail(function () { window.alert(mvxtCustomizer.failed); })
      .always(function () { $button.prop('disabled', false).val(label); });
  });
});
