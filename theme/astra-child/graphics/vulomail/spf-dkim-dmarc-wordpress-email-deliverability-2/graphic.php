<?php
/**
 * spf-dkim-dmarc-wordpress-email-deliverability-2 (vm-graphic)
 * Used on: spf-dkim-dmarc-wordpress-email-deliverability
 *
 * @package AstraChild
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="vm-graphic vm-g-code vm-b-codeblock"><div class="vm:overflow-hidden vm:rounded-2xl vm:border vm:border-code-line vm:bg-code-bg vm:text-code-text vm:shadow-[0_30px_60px_-30px_rgba(19,20,27,0.6)]"><div class="vm:flex vm:items-center vm:gap-2 vm:border-b vm:border-white/5 vm:px-4 vm:py-3"><span class="vm:h-2.5 vm:w-2.5 vm:rounded-full vm:bg-[var(--traffic-red)]"></span><span class="vm:h-2.5 vm:w-2.5 vm:rounded-full vm:bg-[var(--traffic-amber)]"></span><span class="vm:h-2.5 vm:w-2.5 vm:rounded-full vm:bg-[var(--traffic-green)]"></span><span class="vm:ml-3 vm:font-mono vm:text-xs vm:text-white/40">DNS records (replace with your provider&#039;s values)</span></div><pre class="vm:code-scroll vm:overflow-x-auto vm:p-5 vm:font-mono vm:text-[0.8rem] vm:leading-relaxed"><code>example.com.   TXT   &quot;v=spf1 include:_spf.example-provider.com ~all&quot;
_dmarc.example.com.   TXT   &quot;v=DMARC1; p=none; rua=mailto:reports@example.com&quot;</code></pre></div></div>
