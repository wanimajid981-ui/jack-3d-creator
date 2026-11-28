import type { MouseEvent } from 'react';

export interface NavTargetOptions {
  section?: string;
  href?: string;
  url?: string;
}

export function resolveNavTarget(
  label: string,
  options?: NavTargetOptions | string
): string {
  if (typeof options === 'string' && options.trim().length > 0) {
    return options.trim();
  }

  if (options && typeof options === 'object') {
    const raw = options.href ?? options.url ?? options.section;
    if (raw && raw.trim().length > 0) {
      const trimmed = raw.trim();
      if (
        trimmed.startsWith('#') ||
        trimmed.startsWith('/') ||
        /^(https?:|mailto:|tel:)/i.test(trimmed)
      ) {
        return trimmed;
      }
      return `#${trimmed}`;
    }
  }

  const slug = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return slug ? `#${slug}` : '#';
}

export function presetNavHref(target?: string | null): string {
  if (!target || target.trim().length === 0) {
    return '#';
  }

  const trimmed = target.trim();
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('/') ||
    /^(https?:|mailto:|tel:)/i.test(trimmed)
  ) {
    return trimmed;
  }

  return `#${trimmed}`;
}

export function navigateToSection(
  target: string,
  event?: MouseEvent<HTMLElement>
): void {
  const href = presetNavHref(target);
  if (!href.startsWith('#')) {
    return;
  }

  event?.preventDefault();

  if (href === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const id = href.slice(1);
  const element =
    document.getElementById(id) ?? document.querySelector<HTMLElement>(href);

  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
    window.history.pushState(null, '', href);
  }
}

export function handlePresetNavClick(
  event: MouseEvent<HTMLElement>,
  target?: string | null
): void {
  const href = presetNavHref(
    target ?? event.currentTarget.getAttribute('href')
  );

  if (!href.startsWith('#')) {
    return;
  }

  navigateToSection(href, event);
}

export function applyPresetHashOnLoad(): void {
  const hash = window.location.hash;
  if (!hash || hash === '#') {
    return;
  }

  const id = hash.slice(1);
  const element =
    document.getElementById(id) ?? document.querySelector<HTMLElement>(hash);

  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
