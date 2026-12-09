/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return (
    <style jsx global>{`
      .bottom-button-group {
        box-shadow: 0px -3px 10px 0px rgba(0, 0, 0, 0.1);
      }

      ${themeConsoleStyle('gitbook', CONFIG)}

      #theme-gitbook {
        --gb-ink: var(--gitbook-console-text);
        --gb-muted: color-mix(in srgb, var(--gb-ink) 65%, var(--gitbook-console-bg));
        --gb-surface: var(--gitbook-console-bg);
        --gb-rail: color-mix(in srgb, var(--gb-surface) 97%, var(--gb-ink));
        --gb-line: var(--gitbook-console-border);
        --gb-accent: color-mix(in srgb, var(--gitbook-console-primary) 70%, var(--gb-ink));
        --gb-hover: color-mix(in srgb, var(--gb-ink) 5%, var(--gb-surface));
        --gb-selected: color-mix(in srgb, var(--gitbook-console-primary) 10%, var(--gb-surface));
        color: var(--gb-ink);
        font-weight: 400;
        -webkit-font-smoothing: antialiased;
      }

      #theme-gitbook ::selection {
        background: var(--gb-selected);
        color: var(--gb-ink);
      }

      #theme-gitbook :is(a, button, input):focus-visible {
        outline: 2px solid var(--gb-accent);
        outline-offset: 3px;
      }

      #theme-gitbook #wrapper { gap: 0; }
      #theme-gitbook #center-wrapper { min-width: 0; padding-top: 64px; }
      #theme-gitbook #container-inner { padding: 0 28px; max-width: 800px; }

      #theme-gitbook .gitbook-header-bar {
        border-color: var(--gb-line);
        background-color: var(--gb-surface) !important;
      }
      #theme-gitbook #logo-wrapper a { font-size: 20px; letter-spacing: -0.025em; }
      #theme-gitbook #logo-wrapper img { border-radius: 6px; }
      #theme-gitbook #top-nav input {
        font-size: 13px;
        line-height: 38px;
        background: var(--gb-rail);
        color: var(--gb-ink);
        border-color: var(--gb-line);
        caret-color: var(--gb-accent);
      }
      #theme-gitbook #top-nav input::placeholder { color: var(--gb-muted); }
      #theme-gitbook #top-nav input:focus { box-shadow: none; }
      #theme-gitbook .gitbook-theme-toggle,
      #theme-gitbook .gitbook-mobile-menu-toggle,
      #theme-gitbook .gitbook-drawer-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 36px;
        height: 36px;
        border-radius: 6px;
        color: var(--gb-muted);
      }
      #theme-gitbook .gitbook-theme-toggle svg { width: 20px; height: 20px; }
      #theme-gitbook :is(.gitbook-theme-toggle, .gitbook-mobile-menu-toggle, .gitbook-drawer-close):hover { background: var(--gb-hover); color: var(--gb-ink); }

      #theme-gitbook .gitbook-sidebar {
        width: 288px;
        flex: 0 0 288px;
        background: var(--gb-rail);
        border-right: 1px solid var(--gb-line);
      }
      #theme-gitbook .gitbook-sidebar-inner { padding-top: 88px; }
      #theme-gitbook .gitbook-sidebar-scroll {
        min-height: 0;
        flex: 1;
        padding: 0 14px 24px;
        scrollbar-width: thin;
        scrollbar-color: var(--gb-line) transparent;
        overscroll-behavior: contain;
      }
      #theme-gitbook #posts-wrapper {
        padding-right: 0;
        letter-spacing: 0;
        font-size: 14px;
      }
      #theme-gitbook .gitbook-nav-group {
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        width: 100%;
        min-height: 36px;
        margin: 3px 0;
        padding: 7px 28px 7px 10px;
        gap: 12px;
        border-radius: 6px;
        text-align: left;
        line-height: 22px;
        color: var(--gb-ink);
        transition: background-color 150ms ease-out;
      }
      #theme-gitbook .gitbook-nav-group i { font-size: 10px; color: var(--gb-muted); }
      #theme-gitbook .gitbook-nav-group[aria-expanded='true'] { font-weight: 600; }
      #theme-gitbook .gitbook-nav-children { padding-left: 12px; }
      #theme-gitbook .gitbook-nav-link {
        display: block;
        border-radius: 6px;
        color: var(--gb-muted);
        transition: color 150ms ease-out, background-color 150ms ease-out;
      }
      #theme-gitbook .gitbook-nav-link-content {
        padding: 6px 28px 6px 10px;
        line-height: 22px;
        overflow-wrap: anywhere;
      }
      #theme-gitbook .gitbook-nav-group > span.absolute,
      #theme-gitbook .gitbook-nav-link-content > span.absolute {
        top: 50%;
        right: 10px;
        transform: translateY(-50%);
      }
      #theme-gitbook .gitbook-nav-group:hover,
      #theme-gitbook .gitbook-nav-link:hover { background: var(--gb-hover); color: var(--gb-ink); }
      #theme-gitbook .gitbook-nav-link[aria-current='page'] {
        background: var(--gb-selected);
        color: var(--gb-accent);
        font-weight: 600;
      }

      #theme-gitbook .gitbook-footer {
        position: relative;
        flex-shrink: 0;
        margin: 0 20px;
        padding: 20px 0 22px;
        border-top: 1px solid var(--gb-line);
        color: var(--gb-muted);
        font-size: 12px;
        line-height: 20px;
      }
      #theme-gitbook .gitbook-footer-identity {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 4px 12px;
      }
      #theme-gitbook .gitbook-footer-author {
        font-size: 13px;
        font-weight: 600;
        color: var(--gb-ink);
        text-decoration: none;
      }
      #theme-gitbook .gitbook-footer-copyright { font-variant-numeric: tabular-nums; }
      #theme-gitbook .gitbook-social-links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px 8px;
        margin: 8px -6px 6px;
      }
      #theme-gitbook .gitbook-social-links :is(a, button) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        min-width: 36px;
        min-height: 36px;
        padding: 6px;
        border-radius: 6px;
        cursor: pointer;
        color: var(--gb-muted);
        transition: color 150ms ease-out, background-color 150ms ease-out;
      }
      #theme-gitbook .gitbook-social-links :is(a, button):hover {
        color: var(--gb-accent);
        background: var(--gb-hover);
      }
      #theme-gitbook .gitbook-social-links i { font-size: 14px; }
      #theme-gitbook .gitbook-social-links:empty { display: none; }
      #theme-gitbook .gitbook-footer-stats { display: flex; flex-wrap: wrap; gap: 4px 16px; }
      #theme-gitbook .gitbook-footer-stats > span { white-space: nowrap; }
      #theme-gitbook .gitbook-footer-stats i { margin-right: 6px; font-size: 11px; }
      #theme-gitbook .gitbook-footer-stats [class*='busuanzi_value'] {
        margin-right: 4px;
        font-variant-numeric: tabular-nums;
      }
      #theme-gitbook .gitbook-footer-registration { margin-top: 8px; }
      #theme-gitbook .gitbook-wechat { position: relative; }
      #theme-gitbook .gitbook-wechat-code {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 0;
        width: 136px;
        padding: 12px;
        background: white;
        border: 1px solid var(--gb-line);
        border-radius: 12px;
        z-index: 40;
      }

      #theme-gitbook .gitbook-article-title {
        padding-top: 48px;
        font-size: 32px;
        line-height: 1.4;
        font-weight: 650;
        letter-spacing: -0.025em;
        text-wrap: balance;
        color: var(--gb-ink);
      }
      #theme-gitbook #container > dl { margin-top: 14px; margin-bottom: 32px; font-size: 13px; }
      #theme-gitbook #article-wrapper .notion { color: var(--gb-ink); line-height: 1.85; }
      #theme-gitbook #article-wrapper .notion-page { margin-top: 0; }
      #theme-gitbook #article-wrapper .notion-page > .notion-callout:first-child { margin-top: 0; }
      #theme-gitbook #article-wrapper .notion-text { padding: 5px 0; }
      #theme-gitbook #article-wrapper .notion-h {
        color: var(--gb-ink);
        font-weight: 600;
        letter-spacing: -0.015em;
        scroll-margin-top: 100px;
      }
      #theme-gitbook #article-wrapper :is(.notion-h1, .notion-h2) { margin-top: 36px; margin-bottom: 14px; }
      #theme-gitbook #article-wrapper .notion-callout {
        margin: 20px 0;
        padding: 18px 20px;
        border-color: var(--gb-line);
        border-radius: 8px;
        background: var(--gb-rail);
      }
      #theme-gitbook #article-wrapper .notion-asset-wrapper img { border-radius: 8px; }
      #theme-gitbook .gitbook-welcome { margin-top: 52px; font-size: 24px; font-weight: 500; }

      #theme-gitbook .gitbook-right-sidebar { width: 224px; padding-right: 24px; }
      #theme-gitbook .gitbook-right-sidebar > div { padding-top: 116px; }
      #theme-gitbook .gitbook-catalog { font-size: 13px; }
      #theme-gitbook .gitbook-catalog-title { display: none; }
      #theme-gitbook .gitbook-right-sidebar .gitbook-catalog-title { display: block; margin: 0 10px 14px; font-size: 13px; font-weight: 600; }
      #theme-gitbook .gitbook-catalog-link {
        display: block;
        padding: 7px 10px;
        border-radius: 6px;
        line-height: 22px;
        font-weight: 400;
        color: var(--gb-muted);
        transition: color 150ms ease-out, background-color 150ms ease-out;
      }
      #theme-gitbook .gitbook-catalog-link:hover { background: var(--gb-hover); color: var(--gb-ink); }
      #theme-gitbook .gitbook-catalog-link[aria-current='location'] {
        color: var(--gb-accent);
        background: var(--gb-selected);
        font-weight: 600;
      }
      #theme-gitbook .gitbook-catalog-link span { max-width: 100%; vertical-align: middle; }
      #theme-gitbook .gitbook-article-around {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 16px;
        margin: 40px 0;
        padding-top: 24px;
        border-top: 1px solid var(--gb-line);
      }
      #theme-gitbook .gitbook-article-adjacent { display: flex; align-items: center; gap: 14px; min-height: 72px; padding: 12px; border-radius: 8px; }
      #theme-gitbook .gitbook-article-adjacent:hover { background: var(--gb-rail); }
      #theme-gitbook .gitbook-article-next { justify-content: flex-end; text-align: right; }
      #theme-gitbook .gitbook-adjacent-label { display: block; font-size: 12px; color: var(--gb-muted); }
      #theme-gitbook .gitbook-adjacent-title { display: block; margin-top: 5px; line-height: 24px; font-weight: 500; color: var(--gb-ink); }
      #theme-gitbook .gitbook-article-adjacent i { font-size: 12px; color: var(--gb-muted); }
      #theme-gitbook .gitbook-bottom-nav { border-color: var(--gb-line); }
      #theme-gitbook .gitbook-bottom-nav button { border: 0; border-radius: 0; box-shadow: none; }
      #theme-gitbook .gitbook-bottom-nav button[aria-expanded='true'] { color: var(--gb-accent) !important; background-color: var(--gb-selected); }

      @media (min-width: 1440px) {
        #theme-gitbook .gitbook-right-sidebar { display: block; }
        #theme-gitbook #container-inner { padding-right: 40px; padding-left: 40px; }
      }
      @media (max-width: 767px) {
        #theme-gitbook { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
        #theme-gitbook #logo-wrapper a { font-size: 18px; }
        #theme-gitbook :is(.gitbook-theme-toggle, .gitbook-mobile-menu-toggle, .gitbook-drawer-close) { width: 44px; height: 44px; }
        #theme-gitbook #container-inner { padding: 0 22px; }
        #theme-gitbook .gitbook-article-title { padding-top: 30px; font-size: 27px; }
        #theme-gitbook #container > dl { gap: 2px 14px; margin-bottom: 24px; font-size: 12px; }
        #theme-gitbook #article-wrapper .notion { font-size: 15px; }
        #theme-gitbook #article-wrapper .notion-callout { padding: 14px; }
        #theme-gitbook .gitbook-mobile-footer { margin-top: 32px; }
        #theme-gitbook .gitbook-footer { margin: 0 24px; padding-bottom: 24px; }
        #theme-gitbook .gitbook-social-links :is(a, button) { min-height: 44px; min-width: 44px; }
        #theme-gitbook .gitbook-article-around { gap: 8px; }
        #theme-gitbook .gitbook-article-adjacent { padding: 8px 0; gap: 8px; }
        #theme-gitbook .gitbook-adjacent-title { font-size: 14px; line-height: 22px; }
        #theme-gitbook .gitbook-nav-group { min-height: 44px; padding-top: 11px; padding-bottom: 11px; }
        #theme-gitbook .gitbook-nav-link-content { padding-top: 11px; padding-bottom: 11px; }
      }
      @media (prefers-reduced-motion: reduce) {
        #theme-gitbook :is(.gitbook-nav-group, .gitbook-nav-link, .gitbook-catalog-link) { transition: none; }
        #theme-gitbook { scroll-behavior: auto; }
      }
  `}</style>
  )
}

export { Style }
