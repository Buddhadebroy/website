/* Block editor: the "MultiVendorX element" settings (HTML tag and extra attributes), icons and page classes. */
(function (wp, data) {
  var el = wp.element.createElement, useState = wp.element.useState;
  var blocks = ['kadence/rowlayout', 'kadence/column', 'kadence/advancedheading', 'kadence/advancedbtn', 'kadence/singlebtn'];

  wp.hooks.addFilter('blocks.registerBlockType', 'mvxt/attributes', function (settings, name) {
    if (blocks.indexOf(name) < 0) return settings;
    return Object.assign({}, settings, {
      attributes: Object.assign({}, settings.attributes, { mvxTag: { type: 'string' }, mvxAttrs: { type: 'object' } })
    });
  });

  function Panel(props) {
    var start = JSON.stringify(props.attributes.mvxAttrs || {}, null, 1);
    var state = useState(start), text = state[0], setText = state[1];
    var valid = true;
    try { JSON.parse(text || '{}'); } catch (e) { valid = false; }
    return el(wp.blockEditor.InspectorControls, { group: 'advanced' },
      el(wp.components.TextControl, {
        label: 'MultiVendorX element: HTML tag',
        help: 'Example: div, li, a. Use "none" to print only the inner blocks.',
        value: props.attributes.mvxTag || '',
        onChange: function (v) { props.setAttributes({ mvxTag: v || undefined }); }
      }),
      el(wp.components.TextareaControl, {
        label: 'MultiVendorX element: extra attributes (JSON)',
        help: valid ? 'Example: {"href":"/pricing/"}' : 'This is not valid JSON, so it is not saved yet.',
        value: text,
        onChange: function (v) {
          setText(v);
          try { props.setAttributes({ mvxAttrs: JSON.parse(v || '{}') }); } catch (e) { /* wait for valid JSON */ }
        }
      })
    );
  }

  wp.hooks.addFilter('editor.BlockEdit', 'mvxt/panel', wp.compose.createHigherOrderComponent(function (Edit) {
    return function (props) {
      if (!props.attributes.mvxTag || blocks.indexOf(props.name) < 0) return el(Edit, props);
      return el(wp.element.Fragment, null, el(Edit, props), props.isSelected ? el(Panel, props) : null);
    };
  }, 'withMvxtPanel'));

  wp.hooks.addFilter('editor.BlockListBlock', 'mvxt/wrapper', wp.compose.createHigherOrderComponent(function (Block) {
    return function (props) {
      if (!props.attributes || !props.attributes.mvxTag) return el(Block, props);
      return el(Block, Object.assign({}, props, { wrapperProps: Object.assign({}, props.wrapperProps, { 'data-mvxt': props.attributes.mvxTag }) }));
    };
  }, 'withMvxtWrapper'));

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
    (content.match(/mvxt-s-[a-z0-9-]+/g) || []).forEach(function (name) {
      ((data.assets[name.slice(7)] || {}).body || []).forEach(function (c) { doc.body.classList.add(c); });
    });
    var box = doc.createElement('div');
    box.style.display = 'none';
    box.innerHTML = data.icons;
    doc.body.appendChild(box);
  });
})(window.wp, window.mvxtEditor);
