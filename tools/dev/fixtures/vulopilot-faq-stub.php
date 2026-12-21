<?php
/**
 * Plugin Name: VuloPilot FAQ test stand-in (dev only)
 * Description: Test sites only (tools/dev): stands in for the VuloPilot plugin's FAQ block (vulopilot/faq), which is
 * not built here. Same attributes, same saved code (save: null, a dynamic block) and the same markup as the plugin's
 * FaqRenderer (accordion, plus/minus icon, cards), so blog posts can be checked in the editor and on the page. Never
 * install on a real site: there the real VuloPilot plugin does this.
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'init',
	static function () {
		if ( WP_Block_Type_Registry::get_instance()->is_registered( 'vulopilot/faq' ) ) {
			return;
		}
		wp_register_script( 'vulopilot-faq-stub', '', array( 'wp-blocks', 'wp-element' ), '1', true );
		wp_add_inline_script(
			'vulopilot-faq-stub',
			"wp.blocks.registerBlockType('vulopilot/faq',{apiVersion:3,title:'FAQ',category:'widgets',attributes:{questions:{type:'array',default:[]},allowMultipleOpen:{type:'boolean',default:true},initialOpenIndex:{type:'number',default:null}},supports:{html:false,anchor:true},edit:function(p){return wp.element.createElement('div',{className:'vulopilot-faq'},(p.attributes.questions||[]).map(function(q,i){return wp.element.createElement('p',{key:i},wp.element.createElement('strong',null,q.question))}))},save:function(){return null}});"
		);
		register_block_type(
			'vulopilot/faq',
			array(
				'editor_script'   => 'vulopilot-faq-stub',
				'attributes'      => array(
					'questions'         => array( 'type' => 'array', 'default' => array() ),
					'allowMultipleOpen' => array( 'type' => 'boolean', 'default' => true ),
					'initialOpenIndex'  => array( 'type' => 'number', 'default' => null ),
					'headingLevel'      => array( 'type' => 'number', 'default' => 0 ),
				),
				'render_callback' => static function ( $attributes ) {
					$html  = '';
					$first = isset( $attributes['initialOpenIndex'] ) && is_numeric( $attributes['initialOpenIndex'] ) ? (int) $attributes['initialOpenIndex'] : null;
					$name  = ! isset( $attributes['allowMultipleOpen'] ) || ! empty( $attributes['allowMultipleOpen'] ) ? '' : ' name="' . esc_attr( wp_unique_id( 'vulopilot-faq-' ) ) . '"';
					$index = 0;
					// Like the plugin: with a heading level (2–6) the question text is that heading.
					$level = isset( $attributes['headingLevel'] ) ? (int) $attributes['headingLevel'] : 0;
					$level = $level >= 2 && $level <= 6 ? $level : 0;
					foreach ( (array) ( $attributes['questions'] ?? array() ) as $q ) {
						$question = trim( wp_kses_post( (string) ( $q['question'] ?? '' ) ) );
						$answer   = trim( wp_kses_post( (string) ( $q['answer'] ?? '' ) ) );
						if ( '' === wp_strip_all_tags( $question ) || '' === wp_strip_all_tags( $answer ) ) {
							continue;
						}
						if ( $level ) {
							$question = '<h' . $level . ' class="vulopilot-faq__question-text">' . $question . '</h' . $level . '>';
						}
						$html .= '<details class="vulopilot-faq__item"' . $name . ( $index === $first ? ' open' : '' ) . '><summary class="vulopilot-faq__question">' . $question . '<span class="vulopilot-faq__icon" aria-hidden="true"><span class="vulopilot-faq__icon-closed">+</span><span class="vulopilot-faq__icon-open">&#8722;</span></span></summary><div class="vulopilot-faq__answer">' . $answer . '</div></details>';
						++$index;
					}
					return $html ? '<div ' . get_block_wrapper_attributes( array( 'class' => 'vulopilot-faq vulopilot-faq--icon-right vulopilot-faq--appearance-cards' ) ) . '>' . $html . '</div>' : '';
				},
			)
		);
	}
);
