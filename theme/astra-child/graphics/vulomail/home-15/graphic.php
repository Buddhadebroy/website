<?php
/**
 * home-15 (vm-graphic)
 * Used on: home
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-code"><div data-vm-parallax="0.12"><div data-vm-reveal data-delay="0.15"><div class="vm:overflow-hidden vm:rounded-2xl vm:border vm:border-code-line vm:bg-code-bg vm:text-code-text vm:shadow-[0_30px_60px_-30px_rgba(19,20,27,0.6)]"><div class="vm:flex vm:items-center vm:gap-2 vm:border-b vm:border-white/5 vm:px-4 vm:py-3"><span class="vm:h-2.5 vm:w-2.5 vm:rounded-full vm:bg-[var(--traffic-red)]"></span><span class="vm:h-2.5 vm:w-2.5 vm:rounded-full vm:bg-[var(--traffic-amber)]"></span><span class="vm:h-2.5 vm:w-2.5 vm:rounded-full vm:bg-[var(--traffic-green)]"></span><span class="vm:ml-3 vm:font-mono vm:text-xs vm:text-white/40">my-plugin.php</span></div><pre class="vm:code-scroll vm:overflow-x-auto vm:p-5 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>if ( function_exists( &#039;vulomail_send_sms&#039; )
  &amp;&amp; vulomail_is_sms_ready() ) {

  vulomail_send_sms( $phone, $text, array(
    &#039;source&#039; =&gt; &#039;my-plugin&#039;,
  ) );
}</code></pre></div></div></div></div>
