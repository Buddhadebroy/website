<?php
/**
 * home-13 (wp-block-vuloform-graphic)
 * Used on: home
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="wp-block-vuloform-graphic"><div class="vf-scope vf-graphic vf-graphic-embed-code"><div class="relative rounded-[28px] bg-ink p-2 shadow-[0_40px_80px_-40px_rgba(13,26,69,0.6)]">
	<div class="flex items-center justify-between px-4 py-3">
		<div class="flex gap-1.5"><span class="h-3 w-3 rounded-full bg-white/20"></span><span class="h-3 w-3 rounded-full bg-white/20"></span><span class="h-3 w-3 rounded-full bg-white/20"></span></div>
		<button type="button" class="vf-copy rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20" data-done="Copied ✓">Copy</button>
	</div>
	<div class="min-h-[200px] rounded-[22px] bg-[#13235a] p-6">
				<div class="vf-tab">
			<pre class="vf-code m-0 overflow-x-auto bg-transparent p-0 font-mono text-sm leading-relaxed whitespace-pre-wrap text-[#9ff0c9]">&lt;!-- wp:vuloform/form {&quot;formId&quot;:12} /--&gt;</pre>
			<p class="mt-6 border-t border-white/10 pt-4 text-sm text-white/60">Add the VuloForm block to any page or post and pick a published form from the list.</p>
		</div>
				<div class="vf-tab">
			<pre class="vf-code m-0 overflow-x-auto bg-transparent p-0 font-mono text-sm leading-relaxed whitespace-pre-wrap text-[#9ff0c9]"><?php /* The bracket is in its own tag, so WordPress shows the shortcode and does not run it. */ ?><span>[</span>vuloform id=&quot;12&quot;]</pre>
			<p class="mt-6 border-t border-white/10 pt-4 text-sm text-white/60">Paste it into a page, a text widget, or any page builder&#039;s shortcode element.</p>
		</div>
				<div class="vf-tab">
			<pre class="vf-code m-0 overflow-x-auto bg-transparent p-0 font-mono text-sm leading-relaxed whitespace-pre-wrap text-[#9ff0c9]">&lt;?php echo vuloform_render( 12 ); ?&gt;</pre>
			<p class="mt-6 border-t border-white/10 pt-4 text-sm text-white/60">Render a form straight from your theme or plugin.</p>
		</div>
				<div class="vf-tab">
			<pre class="vf-code m-0 overflow-x-auto bg-transparent p-0 font-mono text-sm leading-relaxed whitespace-pre-wrap text-[#9ff0c9]">&lt;div data-vuloform=&quot;12&quot;&gt;&lt;/div&gt;
&lt;script src=&quot;https://example.com/wp-content/plugins/vuloform/
  assets/js/public/vuloform-embed.min.js
  ?site=https%3A%2F%2Fexample.com%2Fwp-json&quot; async&gt;&lt;/script&gt;</pre>
			<p class="mt-6 border-t border-white/10 pt-4 text-sm text-white/60">Landing page, shop or static site — not an iframe, so it inherits the host page&#039;s fonts and width.</p>
		</div>
			</div>
</div>
</div></div>
