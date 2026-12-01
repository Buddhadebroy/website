/* Block editor: adds the MultiVendorX icons to Kadence's icon picker, and the page classes to the canvas. */
(function (wp, data) {
  /* The same icons as in inc/icons.php, in the format of the icon picker. */
  wp.hooks.addFilter('kadence.icon_options', 'mvx/icons', function (icons) {
    return Object.assign({}, icons, data.picker);
  });
  wp.hooks.addFilter('kadence.icon_options_names', 'mvx/icon-names', function (names) {
    return Object.assign({ MultiVendorX: Object.keys(data.picker) }, names);
  });

  /* Add the icons and the page classes to the editor canvas (it can be an iframe). */
  var done;
  wp.data.subscribe(function () {
    var frame = document.querySelector('iframe[name="editor-canvas"]');
    var doc = frame ? frame.contentDocument : document;
    var root = doc && doc.querySelector('.editor-styles-wrapper');
    if (!root || done === root) return;
    var editor = wp.data.select('core/editor'), content = editor && editor.getEditedPostContent ? editor.getEditedPostContent() : '';
    if (!content) return;
    done = root;
    (content.match(/mvx-s-[a-z0-9-]+/g) || []).forEach(function (name) {
      ((data.assets[name.slice(7)] || {}).body || []).forEach(function (c) { doc.body.classList.add(c); });
    });
    var box = doc.createElement('div');
    box.style.display = 'none';
    box.innerHTML = data.icons;
    doc.body.appendChild(box);
  });
})(window.wp, window.mvxEditor);
