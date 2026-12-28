/**
 * Customize → Website Brand → Import website settings (inc/import.php): file field, options and button. The file
 * goes to the REST route astra-child/v1/import; then the Customizer reloads, and the website's header, menu and
 * footer are created on that load.
 */
( function ( api, apiFetch, t ) {
	api.control( 'astra_child_import', function ( control ) {
		var box = control.container[ 0 ];
		var html =
			'<p><input type="file" accept=".gz,.json"></p>' +
			'<p><label><input type="checkbox" data-o="pages"> ' + t.pages + '</label></p>' +
			'<p><label><input type="checkbox" data-o="patterns"> ' + t.patterns + '</label></p>' +
			'<p><label><input type="checkbox" data-o="overwrite"> ' + t.overwrite + '</label></p>' +
			'<p><label><input type="checkbox" data-o="products"> ' + t.products + '</label></p>' +
			'<p><label><input type="checkbox" data-o="reset"> ' + t.reset + '</label></p>' +
			'<p><button type="button" class="button button-primary">' + t.button + '</button></p>' +
			'<p class="description" data-msg></p>';
		box.insertAdjacentHTML( 'beforeend', html );
		var file = box.querySelector( 'input[type=file]' );
		var button = box.querySelector( 'button' );
		var msg = box.querySelector( '[data-msg]' );
		msg.textContent = t.created || t.imported;
		button.addEventListener( 'click', function () {
			if ( ! file.files.length ) {
				file.click();
				return;
			}
			var body = new FormData();
			body.append( 'import', file.files[ 0 ] );
			box.querySelectorAll( '[data-o]' ).forEach( function ( c ) {
				body.append( c.getAttribute( 'data-o' ), c.checked ? '1' : '0' );
			} );
			button.disabled = true;
			msg.textContent = t.busy;
			apiFetch( { path: '/astra-child/v1/import', method: 'POST', body: body } ).then(
				function ( r ) {
					msg.textContent = r.message;
					// The new settings belong to the website now: reload without asking about unsaved changes.
					api.state( 'saved' ).set( true );
					window.location.reload();
				},
				function ( e ) {
					button.disabled = false;
					msg.textContent = ( e && e.message ) || 'Import failed.';
				}
			);
		} );
	} );
} )( wp.customize, wp.apiFetch, window.ASTRA_CHILD_IMPORT );
