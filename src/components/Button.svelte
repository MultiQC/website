<script lang="ts">
  import Icon from "@iconify/svelte";

  interface Props {
    btnId?: string;
    classes?: string;
    theme?: string;
    forceLight?: boolean;
    variant?: string;
    size?: string;
    noShadow?: boolean;
    submit?: boolean;
    to?: string;
    arrow?: boolean;
    newTab?: boolean;
    disabled?: boolean;
    children?: import("svelte").Snippet;
    onclick?: (event: MouseEvent) => void;
  }

  let {
    btnId = "",
    classes = "",
    theme = "default",
    forceLight = false,
    variant = "reset",
    size = "reset",
    noShadow = false,
    submit = false,
    to = "",
    arrow = false,
    newTab = false,
    disabled = false,
    children,
    onclick,
  }: Props = $props();

  const buttonClassName = $derived(
    classes +
      " group font-body font-medium leading-none inline-flex items-center justify-center select-none transition-all duration-200 disabled:opacity-50" +
      [
        variant === "reset" ? "bg-transparent" : "",
        theme === "default" && variant === "primary" ? "btn-primary" : "",
        theme === "default" && variant === "secondary" ? "btn-secondary" : "",
        theme === "default" && variant === "accent" ? "btn-accent" : "",
        theme === "alternative" && variant === "primary" ? "btn-primary-alt" : "",
        theme === "alternative" && variant === "secondary" ? "btn-secondary-alt" : "",
        theme === "alternative" && variant === "accent" ? "btn-accent-alt" : "",
        forceLight ? "btn-force-light" : "",
        size === "reset" ? "px-0 py-0" : "",
        size === "xs" ? "px-4 py-2 rounded-full text-xs font-normal" : "",
        size === "sm" ? "px-4 py-2 rounded-full text-sm font-normal" : "",
        size === "md" ? "px-8 py-4 rounded-full text-base" : "",
        size === "lg" ? "px-8 py-6 rounded-full text-lg" : "",
        arrow && size === "sm" ? "hover:pr-10" : "",
        arrow && size === "md" ? "hover:pr-14" : "",
        !noShadow ? "shadow" : "",
        arrow ? "relative" : "",
      ].join(" "),
  );

  const iconClassNames = $derived(
    "absolute opacity-0 group-hover:opacity-100 block top-1/2 right-4 transition-opacity duration-100" +
      [size === "sm" ? "h-4 w-4 -mt-2" : "", size === "md" ? "h-6 w-6 -mt-3" : ""].join(" "),
  );
</script>

{#if submit}
  <button type="submit" id={btnId} class={buttonClassName} {disabled} {onclick}>
    {@render children?.()}
    {#if arrow}
      <Icon icon="mdi:arrow-right" class={iconClassNames} />
    {/if}
  </button>
{:else if to}
  <a
    href={to}
    id={btnId}
    class={buttonClassName}
    target={newTab ? "_blank" : null}
    {disabled}
    {onclick}
  >
    {@render children?.()}
    {#if arrow}
      <Icon icon="mdi:arrow-right" class={iconClassNames} />
    {/if}
  </a>
{:else}
  <button type="button" id={btnId} class={buttonClassName} {disabled} {onclick}>
    {@render children?.()}
    {#if arrow}
      <Icon icon="mdi:arrow-right" class={iconClassNames} />
    {/if}
  </button>
{/if}
