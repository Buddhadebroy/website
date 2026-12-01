/**
 * Editor canvas: adds the icon sprite (assets/img/icons.svg), so graphics and icons that use <use href="#name">
 * show in the editor like on the site.
 */
( function () {
	var add = function () {
		if ( ! window.{{PREFIX}}_SPRITE || document.getElementById( '{{prefix}}-sprite' ) || ! document.body ) {
			return;
		}
		var box = document.createElement( 'div' );
		box.id = '{{prefix}}-sprite';
		box.style.display = 'none';
		box.innerHTML = window.{{PREFIX}}_SPRITE;
		document.body.insertBefore( box, document.body.firstChild );
	};
	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', add );
	} else {
		add();
	}
} )();
