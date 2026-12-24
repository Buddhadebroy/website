/**
 * Popups (inc/popups.php): opens and closes the <dialog class="kit-popup">s of the page.
 *
 *   exit    a computer: the mouse leaves the page at the top (to the tabs, the address bar); a touch screen, which has
 *           no mouse: the visitor quickly scrolls back up after reading down
 *   click   a link to #<the popup's link>, or the page opened with it (/pricing/#popup-12)
 *   time    after the set seconds
 *   again   exit and time only: a popup the visitor has seen waits for the next page visit, 24 hours, or for ever
 *           (kept in the visitor's browser). A click always opens it. At most one opens by itself per page visit.
 *
 * Closed by the X, a click beside the box, Escape, a link to #close, or an element with data-popup-close.
 * For other scripts: KitPopup.open( link ), KitPopup.close(), and the event kit-popup-open on the dialog.
 */
( function () {
	var root = document.documentElement;
	var popups = Array.prototype.map.call( document.querySelectorAll( 'dialog.kit-popup' ), function ( el ) {
		return Object.assign( { el: el }, JSON.parse( el.getAttribute( 'data-kit-popup' ) ) );
	} );
	var shown = false;

	function seen( popup, write ) {
		try {
			if ( write ) {
				localStorage.setItem( 'kit-popup-' + popup.id, String( Date.now() ) );
			}
			return Number( localStorage.getItem( 'kit-popup-' + popup.id ) ) || 0;
		} catch ( e ) {
			return 0;
		}
	}

	function current() {
		return document.querySelector( 'dialog.kit-popup[open]' );
	}

	function open( popup ) {
		if ( popup.el.open || ! popup.el.showModal ) {
			return;
		}
		close();
		root.style.setProperty( '--kit-popup-bar', window.innerWidth - root.clientWidth + 'px' );
		popup.el.showModal();
		popup.el.scrollTop = 0;
		shown = true;
		if ( ! popup.show ) {
			seen( popup, true );
		}
		popup.el.dispatchEvent( new CustomEvent( 'kit-popup-open', { bubbles: true } ) );
	}

	function close() {
		var el = current();
		if ( el ) {
			el.close();
		}
	}

	function byLink( link ) {
		return popups.filter( function ( popup ) {
			return popup.click && link && popup.link === link;
		} )[ 0 ];
	}

	/** Opened by itself, not by a click: only when nothing is open and the visitor has not seen it too recently. */
	function auto( kind ) {
		if ( shown || current() ) {
			return;
		}
		var next = popups.filter( function ( popup ) {
			var last = seen( popup );
			return kind( popup ) && ( ! last || 'always' === popup.again || ( 'day' === popup.again && Date.now() - last > 864e5 ) );
		} )[ 0 ];
		if ( next ) {
			open( next );
		}
	}

	function leaving() {
		auto( function ( popup ) {
			return popup.exit;
		} );
	}

	popups.forEach( function ( popup ) {
		var el = popup.el;
		var pressed = null;
		el.addEventListener( 'pointerdown', function ( e ) {
			pressed = e.target;
		} );
		el.addEventListener( 'click', function ( e ) {
			// Beside the box; not when text was selected inside and the mouse let go outside.
			if ( ( e.target === el && pressed === el ) || e.target.closest( '[data-popup-close], a[href="#close"]' ) ) {
				e.preventDefault();
				el.close();
			}
		} );
		el.addEventListener( 'close', function () {
			if ( ! popup.show ) {
				seen( popup, true );
			}
			// A video does not play on in a closed popup.
			el.querySelectorAll( 'video, audio' ).forEach( function ( media ) {
				media.pause();
			} );
			el.querySelectorAll( 'iframe[src]' ).forEach( function ( frame ) {
				frame.setAttribute( 'src', frame.getAttribute( 'src' ) );
			} );
		} );
		if ( false !== popup.time ) {
			setTimeout( function () {
				auto( function ( other ) {
					return other === popup;
				} );
			}, popup.time * 1000 );
		}
	} );

	window.KitPopup = {
		open: function ( link ) {
			var popup = byLink( link );
			if ( popup ) {
				open( popup );
			}
			return !! popup;
		},
		close: close,
	};

	var clicked = 0;
	document.addEventListener( 'click', function ( e ) {
		clicked = Date.now();
		var link = e.target.closest && e.target.closest( 'a[href*="#"]' );
		var popup = link && byLink( link.hash.slice( 1 ) );
		if ( popup ) {
			e.preventDefault();
			open( popup );
		}
	}, true );

	var first = popups.filter( function ( popup ) {
		return popup.show;
	} )[ 0 ] || byLink( location.hash.slice( 1 ) );
	if ( first ) {
		open( first );
	}

	// About to leave. Not in the first 2 seconds: the mouse often still comes from the address bar then.
	setTimeout( function () {
		root.addEventListener( 'mouseleave', function ( e ) {
			if ( e.clientY <= 0 ) {
				leaving();
			}
		} );
		if ( ! window.matchMedia( '(hover: none)' ).matches ) {
			return;
		}
		var from = window.scrollY, last = from, since = 0, deepest = from;
		window.addEventListener( 'scroll', function () {
			var y = window.scrollY, now = Date.now();
			deepest = Math.max( deepest, y );
			if ( y > last || now - since > 500 ) {
				from = y;
				since = now;
			}
			last = y;
			// Not a jump the visitor asked for (Back to top, a link to a section).
			if ( deepest > window.innerHeight && from - y > window.innerHeight * 0.6 && now - clicked > 1500 ) {
				leaving();
			}
		}, { passive: true } );
	}, 2000 );
} )();
