/* Customizer → MultiVendorX → Create content: run a task when its button is clicked. */
jQuery(function ($) {
  $(document).on('click', '.mvx-do', function () {
    var $button = $(this), label = $button.val(), task = $button.data('task');
    if (task === 'replace' && !window.confirm(mvxCustomizer.confirm)) return;
    $button.prop('disabled', true).val(mvxCustomizer.working);
    $.post(mvxCustomizer.url, { action: 'mvx_task', task: task, nonce: mvxCustomizer.nonce })
      .done(function (r) {
        window.alert(r.success ? r.data : mvxCustomizer.failed);
        if (r.success) wp.customize.previewer.refresh();
      })
      .fail(function () { window.alert(mvxCustomizer.failed); })
      .always(function () { $button.prop('disabled', false).val(label); });
  });
});
