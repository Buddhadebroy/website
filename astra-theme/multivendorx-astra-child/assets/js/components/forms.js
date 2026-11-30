/* Forms with data-mvxt-form: send the fields, and say "Sent" only when the email really went out. */
jQuery(function ($) {
  $(document).on('submit', 'form[data-mvxt-form]', function (e) {
    e.preventDefault();
    var $form = $(this), $button = $form.find('[type=submit]'), fields = [];
    $form.find('input,select,textarea').each(function () {
      if ((this.type === 'radio' || this.type === 'checkbox') && !this.checked) return;
      var label = $(this).closest('label').find('span').first().text() || this.getAttribute('aria-label') || this.placeholder || this.name || 'Field';
      fields.push({ label: label, value: this.value });
    });
    $button.prop('disabled', true);
    $form.find('.mvxt-form-error').remove();
    $.post(mvxtForms.url, { action: 'mvxt_form', form: $form.data('mvxt-form'), fields: JSON.stringify(fields) })
      .done(function () {
        $button.text(mvxtForms.sent);
        $form.find('.form-ok').slideDown(200);
      })
      .fail(function () {
        $button.prop('disabled', false);
        $('<p class="mvxt-form-error" role="alert" style="color:#b42318"></p>').text(mvxtForms.failed).appendTo($form);
      });
  });
});
