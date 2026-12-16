<script>
  /**
   * @typedef {Object} Props
   * @property {string} [files]
   * @property {string} [terminal_command]
   * @property {string} [stdout]
   * @property {string} [multiqc_ran]
   * @property {import('svelte').Snippet} [run_multiqc_btn]
   * @property {import('svelte').Snippet} [open_report_btn]
   */

  /** @type {Props} */
  let {
    files = "",
    terminal_command = "",
    stdout = "",
    multiqc_ran = "",
    run_multiqc_btn,
    open_report_btn,
  } = $props();
</script>

<div
  class="coding inverse-toggle rounded-sm border border-gray-300/50 bg-white px-5 pt-4 pb-6 font-mono text-sm text-gray-900 subpixel-antialiased shadow-lg dark:border-gray-700 dark:bg-black/20 dark:text-gray-100"
>
  <div class="top mb-2 flex opacity-70">
    <div class="h-3 w-3 rounded-full bg-rose-600"></div>
    <div class="ml-2 h-3 w-3 rounded-full bg-orange-300"></div>
    <div class="ml-2 h-3 w-3 rounded-full bg-green-500"></div>
  </div>
  <div class="mt-4">
    <span class="mr-2 text-green-600 dark:text-green-400">$</span>
    <div
      id="terminal_run_multiqc"
      class={!files || terminal_command.length > 0 ? "hidden" : "inline-block"}
    >
      {@render run_multiqc_btn?.()}
    </div>
    <span id="terminal_command">{terminal_command}</span>
    <span class="blinking_cursor" class:active={files.length > 0} class:hidden={multiqc_ran}>
      &nbsp;
    </span>
    <pre id="stdout" class:hidden={!stdout}>{@html stdout}</pre>
    <div id="terminal_open_report" class="mt-6" class:hidden={multiqc_ran !== "successful"}>
      {@render open_report_btn?.()}
    </div>
  </div>
</div>
