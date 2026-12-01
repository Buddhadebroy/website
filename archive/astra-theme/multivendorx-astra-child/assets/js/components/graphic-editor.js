/* Block editor: the "MultiVendorX Graphic" block. Choose a graphic in the sidebar; the preview is the real output. */
(function (wp) {
  var el = wp.element.createElement, be = wp.blockEditor, c = wp.components;
  wp.blocks.registerBlockType('multivendorx/graphic', {
    edit: function (props) {
      var list = window.mvxGraphics || {};
      var options = [{ value: '', label: '— Choose a graphic —' }].concat(Object.keys(list).map(function (k) { return { value: k, label: list[k] + ' (' + k + ')' }; }));
      return el('div', be.useBlockProps(),
        el(be.InspectorControls, null,
          el(c.PanelBody, { title: 'Graphic' },
            el(c.SelectControl, { label: 'Graphic', value: props.attributes.name, options: options, onChange: function (v) { props.setAttributes({ name: v }); } }),
            el('p', null, 'Graphics are files in the theme folder graphic/parts/.')
          )
        ),
        props.attributes.name
          ? el('div', { style: { pointerEvents: 'none' } }, el(wp.serverSideRender, { block: 'multivendorx/graphic', attributes: props.attributes }))
          : el(c.Placeholder, { icon: 'chart-area', label: 'MultiVendorX Graphic', instructions: 'Choose a graphic in the block settings.' })
      );
    },
    save: function () { return null; }
  });
})(window.wp);
