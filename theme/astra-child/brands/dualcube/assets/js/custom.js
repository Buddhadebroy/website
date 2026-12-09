/**
 * Astra Child Theme - front-end scripts.
 *
 * Covers:
 * - Home page scrolling sections rotation + price table filter + "Flip" stepper.
 * - Variation radio buttons / variation form fallback / sticky product summary /
 *   add-to-cart validation / rank math FAQ accordion / support form helper.
 * - Home page scrolling tabs that highlight based on scroll position.
 *
 * Moved out of inline <script> tags (previously printed via wp_footer in PHP)
 * into a normal enqueued file. Behaviour is unchanged.
 */

jQuery(document).ready(function ($) {
	// ============================================
	// Home page scrolling section rotation
	// ============================================
	var sections = $('.scrolling-section');
	var currentIndex = 0;
	var intervalId = null;
	var isPaused = false;

	function setActiveSection(index) {
		sections.removeClass('active');
		sections.eq(index).addClass('active');
		currentIndex = index;
	}

	function goToNextSection() {
		if (!isPaused) {
			var nextIndex = (currentIndex + 1) % sections.length;
			setActiveSection(nextIndex);
		}
	}

	function startRotation() {
		if (intervalId) {
			clearInterval(intervalId);
		}
		intervalId = setInterval(goToNextSection, 5000); // 5 seconds
	}

	function stopRotation() {
		if (intervalId) {
			clearInterval(intervalId);
			intervalId = null;
		}
	}

	if (sections.length > 0) {
		setActiveSection(0);
		startRotation();
	}

	sections.on('click', function () {
		var clickedIndex = sections.index(this);

		if (clickedIndex === currentIndex) {
			return;
		}

		isPaused = true;
		stopRotation();
		setActiveSection(clickedIndex);

		clearTimeout($(this).data('timeout'));
		var timeout = setTimeout(function () {
			isPaused = false;
			startRotation();
		}, 5000);

		$(this).data('timeout', timeout);
	});

	$(document).on('click', function (e) {
		if (!$(e.target).closest('.scrolling-section').length) {
			if (isPaused) {
				isPaused = false;
				startRotation();
			}
		}
	});

	// ============================================
	// Price table filter
	// ============================================
	function filterItems(filter) {
		$('.item').hide();
		$('.item.' + filter).show();
	}

	filterItems($('#filter-dropdown').val());

	$('#filter-dropdown').on('change', function () {
		filterItems($(this).val());
	});

	// ============================================
	// Variation radio buttons wiring
	// ============================================
	function initVariationRadios() {
		$('.variations_form').each(function () {
			var $form = $(this);
			var $selects = $form.find('select');

			if (!$selects.length) return;

			$selects.each(function () {
				var $select = $(this);
				var $radios = $select.next('.variation-radios');

				if (!$radios.length) return;

				var $firstRadio = $radios.find('input[type="radio"]').first();
				if ($firstRadio.length && !$select.val()) {
					$select.val($firstRadio.val()).trigger('change');
				}

				$radios.on('change', 'input[type="radio"]', function () {
					$select.val($(this).val()).trigger('change');
					$form.trigger('check_variations');
					$form.trigger('woocommerce_variation_select_change');
				});

				$select.on('change', function () {
					var value = $(this).val();
					$radios.find('input[type="radio"]').prop('checked', false);
					$radios.find('input[value="' + value + '"]').prop('checked', true);
				});
			});

			setTimeout(function () {
				$form.trigger('check_variations');
			}, 300);
		});
	}

	// ============================================
	// Variation form handling (fallback)
	// ============================================
	function initVariationForm() {
		$('.variations_form').each(function () {
			var $form = $(this);
			var product_variations = $form.data('product_variations');

			if (!product_variations || !product_variations.length) {
				return;
			}

			if (typeof $.fn.wc_variation_form === 'function') {
				$form.wc_variation_form();
				return;
			}

			$form.find('.variations select').on('change', function () {
				updateVariation($form);
			});

			setTimeout(function () {
				updateVariation($form);
			}, 400);
		});
	}

	function updateVariation($form) {
		var product_variations = $form.data('product_variations');
		var $variation_price = $form.find('.woocommerce-variation-price');
		var $variation_id = $form.find('.variation_id');
		var $variation_availability = $form.find('.woocommerce-variation-availability');
		var $add_to_cart = $form.find('.variations_button, .woocommerce-variation-add-to-cart');
		var attributes = {};
		var all_selected = true;

		$form.find('.variations select').each(function () {
			var name = $(this).attr('name');
			var value = $(this).val();

			if (name && value) {
				var attr_key = name.replace('attribute_', '');
				attributes[attr_key] = value;
			} else {
				all_selected = false;
			}
		});

		if (!all_selected) {
			resetVariation($form);
			return;
		}

		var found_variation = null;

		$.each(product_variations, function (index, variation) {
			var match = true;
			var variation_attrs = variation.attributes;

			$.each(attributes, function (key, value) {
				var attr_key = 'attribute_' + key;
				if (variation_attrs[attr_key] !== undefined && variation_attrs[attr_key] !== value) {
					match = false;
					return false;
				}
			});

			if (match) {
				found_variation = variation;
				return false;
			}
		});

		if (found_variation) {
			$variation_id.val(found_variation.variation_id);

			if (found_variation.price_html) {
				$variation_price.html(found_variation.price_html).show();
			} else {
				$variation_price.html('').hide();
			}

			if (found_variation.availability_html) {
				$variation_availability.html(found_variation.availability_html).show();
			} else {
				$variation_availability.html('').hide();
			}

			$add_to_cart.show();

			$form.trigger('variation_updated', [found_variation]);
		} else {
			resetVariation($form);
			showError($form, 'No variation found for the selected options.');
		}
	}

	function resetVariation($form) {
		var $variation_price = $form.find('.woocommerce-variation-price');
		var $variation_id = $form.find('.variation_id');
		var $variation_availability = $form.find('.woocommerce-variation-availability');
		var $add_to_cart = $form.find('.variations_button, .woocommerce-variation-add-to-cart');

		$variation_id.val(0);
		$variation_price.html('').hide();
		$variation_availability.html('').hide();
		$add_to_cart.hide();

		$form.find('.woocommerce-variation-error').remove();
	}

	function showError($form, message) {
		var $error = $form.find('.woocommerce-variation-error');

		if (!$error.length) {
			$error = $(
				'<div class="woocommerce-variation-error" style="color: #d63638; margin: 10px 0; padding: 8px; background: #f8d7da; border-radius: 4px;">' +
					message +
					'</div>'
			);
			$form.find('.single_variation_wrap').prepend($error);
		} else {
			$error.html(message).show();
		}
	}

	// ============================================
	// Sticky product summary
	// ============================================
	function initStickyHeader() {
		var $productSummary = $('.custom-product-summary');
		var $wrapper = $('.custom-product-wrapper');
		var $section = $('.custom-product');
		var $window = $(window);

		if (!$wrapper.length || !$productSummary.length || !$section.length) {
			return;
		}

		var isSticky = false;
		var scrollTimeout = null;
		var sectionOffset = $section.offset().top;
		var adminBarHeight = $('#wpadminbar').length ? $('#wpadminbar').height() : 0;
		var stickyTop = adminBarHeight;

		function checkSticky() {
			var scrollTop = $window.scrollTop();

			if (scrollTop >= sectionOffset) {
				if (!isSticky) {
					$productSummary.addClass('sticky');
					$productSummary.css('bottom', stickyTop + 'px');
					$productSummary.css('z-index', '99999');
					isSticky = true;
				}
			} else {
				if (isSticky) {
					$productSummary.removeClass('sticky');
					$productSummary.css('bottom', '');
					$productSummary.css('z-index', '');
					isSticky = false;
				}
			}
		}

		$window.on('scroll', function () {
			if (!scrollTimeout) {
				scrollTimeout = setTimeout(function () {
					checkSticky();
					scrollTimeout = null;
				}, 50);
			}
		});

		$window.on('resize', function () {
			sectionOffset = $section.offset().top;
			adminBarHeight = $('#wpadminbar').length ? $('#wpadminbar').height() : 0;
			stickyTop = adminBarHeight;

			if (isSticky) {
				$productSummary.css('bottom', stickyTop + 'px');
			}

			checkSticky();
		});

		setTimeout(checkSticky, 300);
	}

	// ============================================
	// Add to cart validation
	// ============================================
	function initAddToCartValidation() {
		$('.variations_form').on('submit', function (e) {
			var $form = $(this);
			var variation_id = $form.find('.variation_id').val();

			if (!variation_id || variation_id == '0') {
				e.preventDefault();

				var all_selected = true;
				$form.find('.variations select').each(function () {
					if (!$(this).val()) {
						all_selected = false;
						return false;
					}
				});

				var message = all_selected
					? 'Please choose valid product options before adding to cart.'
					: 'Please select all product options before adding to cart.';

				alert(message);
				return false;
			}

			return true;
		});
	}

	// Initialize with slight delay to ensure DOM is ready.
	setTimeout(function () {
		initVariationRadios();
		initVariationForm();
		initStickyHeader();
		initAddToCartValidation();
	}, 100);

	// Also initialize on AJAX complete (for quick view, etc.)
	$(document).on('ajaxComplete', function () {
		initVariationRadios();
		initVariationForm();
	});

	// ============================================
	// Rank Math FAQ accordion
	// ============================================
	$('.rank-math-list-item:first').addClass('active');
	$('.rank-math-list-item:first .rank-math-answer').show();

	$('.rank-math-question').on('click', function () {
		var $listItem = $(this).closest('.rank-math-list-item');

		if ($listItem.hasClass('active')) {
			$listItem.removeClass('active');
			$listItem.find('.rank-math-answer').slideUp(300);
		} else {
			$('.rank-math-list-item.active').removeClass('active').find('.rank-math-answer').slideUp(300);

			$listItem.addClass('active');
			$listItem.find('.rank-math-answer').slideDown(300);
		}
	});

	// ============================================
	// Support form helper
	// ============================================
	var $topicField = $('.product-select');
	var $submit = $('.get-support-btn');
	var $hideField = $('.hide-field');

	$submit.hide();

	var $notice = $(
		'<div class="support-notice">' +
			'<div class="left-section">' +
			'<div class="icon">' +
			'<svg viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"></path></svg>' +
			'</div>' +
			'<div class="details">' +
			'<div class="title">Found a bug or need help?</div>' +
			'<p>Report it on our GitHub Issues page, where you can submit bug reports, feature requests, and track progress.</p>' +
			'</div>' +
			'</div>' +
			'<a href="#" target="_blank" class="support-link dcube-btn">Open GitHub Issues</a>' +
			'</div>'
	);

	$topicField.after($notice);

	function toggleSupport() {
		var product = $('select[name="select-1"]').val();

		var links = {
			moowoodle: 'https://wordpress.org/support/plugin/moowoodle/#new-topic-0',
			ddmatch: 'https://github.com/dualcube/moodle-qtype_ddmatch/issues/new/choose',
			stripepayment: 'https://github.com/dualcube/moodle-enrol_stripepayment/issues/new/choose',
			authorizedotnet: 'https://github.com/dualcube/moodle-paygw_authorizedotnet/issues/new/choose',
			overviewstats: 'https://github.com/dualcube/moodle-report_overviewstats/issues/new/choose',
			quizanalytics: 'https://github.com/dualcube/moodle-gradereport_quizanalytics/issues/new/choose',
			'inactive-user-cleanup': 'https://github.com/dualcube/moodle-tool_inactive_user_cleanup/issues/new/choose',
			'enrolled-courses': 'https://github.com/dualcube/moodle-block_my_enrolled_courses/issues/new/choose',
			roshnilite: 'https://github.com/dualcube/moodle-theme_roshnilite/issues/new',
		};

		if (product === 'two' || product === 'Stripe-Pro') {
			$submit.show();
			$hideField.show();
			$notice.hide();
		} else {
			$submit.hide();
			$hideField.hide();

			if (links[product]) {
				$notice.find('.support-link').attr('href', links[product]);
				$notice.show();
			} else {
				$notice.hide();
			}
		}
	}

	$(document).on('change', 'select[name="select-1"]', toggleSupport);

	toggleSupport();
});

/**
 * Home page scrolling tabs - highlight based on scroll position.
 * Only runs on the front page/home, matching the original PHP conditional
 * (handled via the `astraChildIsHome` flag localized from PHP).
 */
jQuery(document).ready(function ($) {
	if (typeof astraChildData === 'undefined' || !astraChildData.isHome) {
		return;
	}

	var sections = [
		{ section: '.scrolling-section-1', tab: '.scrolling-tab-1' },
		{ section: '.scrolling-section-2', tab: '.scrolling-tab-2' },
		{ section: '.scrolling-section-3', tab: '.scrolling-tab-3' },
	];

	function updateActiveTab() {
		var windowHeight = $(window).height();

		sections.forEach(function (item) {
			var $section = $(item.section);
			var $tab = $(item.tab);

			if (!$section.length || !$tab.length) return;

			var rect = $section[0].getBoundingClientRect();
			var visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
			var totalHeight = rect.bottom - rect.top;
			var visibilityPercent = (visibleHeight / totalHeight) * 100;

			if (visibilityPercent >= 50) {
				$tab.addClass('active');
				$section.addClass('active');
			} else {
				$tab.removeClass('active');
				$section.removeClass('active');
			}
		});
	}

	$(window).on('scroll resize', updateActiveTab);

	setTimeout(updateActiveTab, 100);
});

/**
 * "Flip" stepper (#flipper element with .step0, .step1, ... children and a .next trigger).
 */
document.addEventListener('DOMContentLoaded', function () {
	var Flip = /** @class */ (function () {
		function Flip(el) {
			this.el = jQuery(el);
			this.currentStep = 0;

			jQuery('.next').on('click', this.next.bind(this));
		}

		Flip.prototype.next = function (event) {
			if (event) event.preventDefault();

			var nextStepNum = this.currentStep + 1;
			var currentStepEl = this.el.find('.step' + this.currentStep);
			var nextStepEl = this.el.find('.step' + nextStepNum);

			if (nextStepEl.length) {
				currentStepEl.prev().removeClass('down');
				currentStepEl.removeClass('set').addClass('down');
				nextStepEl.addClass('set').removeClass('down');
				nextStepEl.next().removeClass('down');

				this.currentStep++;
			} else {
				this.el.find('.step').removeClass('set');
				this.el.find('.step' + this.currentStep).addClass('down');
				this.el.find('.step').not('.step' + this.currentStep).removeClass('down');

				this.currentStep = -1;
				this.next();
			}
		};

		return Flip;
	})();

	var flipperElement = document.getElementById('flipper');
	if (flipperElement) {
		var f = new Flip(flipperElement);

		setInterval(function () {
			f.next();
		}, 1500);
	}
});
