/* eslint-disable react/no-unknown-property */
export default function HomePageStyle() {
  return <style jsx global>{`
    #theme-gitbook .gitbook-home { padding: 64px 0 64px; }
    #theme-gitbook .gitbook-home :is(section, h1) { scroll-margin-top: 96px; }
    #theme-gitbook .gitbook-home-profile { display: flex; align-items: center; gap: 24px; }
    #theme-gitbook .gitbook-home-avatar { width: 88px; height: 88px; flex-shrink: 0; overflow: hidden; border-radius: 16px; }
    #theme-gitbook .gitbook-home-avatar img { width: 88px; height: 88px; object-fit: contain; }
    #theme-gitbook .gitbook-home-heading { min-width: 0; }
    #theme-gitbook .gitbook-home h1 { margin: 0; font-size: 36px; line-height: 1.35; letter-spacing: -0.025em; font-weight: 650; overflow-wrap: anywhere; text-wrap: balance; }
    #theme-gitbook .gitbook-home-welcome { margin-top: 10px; font-size: 16px; line-height: 1.75; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-bio { margin-top: 12px; line-height: 1.8; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 24px; margin-top: 28px; }
    #theme-gitbook .gitbook-home-actions .gitbook-social-links { margin: 0; }
    #theme-gitbook .gitbook-home-browse { display: inline-flex; align-items: center; gap: 14px; min-height: 42px; padding: 9px 16px; border-radius: 6px; color: var(--gb-surface); background: var(--gb-accent); font-size: 14px; font-weight: 500; }
    #theme-gitbook .gitbook-home-browse:hover { background: var(--gb-ink); }
    #theme-gitbook .gitbook-home-browse i { font-size: 11px; }
    #theme-gitbook .gitbook-home-section { margin-top: 56px; }
    #theme-gitbook .gitbook-home-section-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
    #theme-gitbook .gitbook-home h2 { font-size: 18px; font-weight: 600; line-height: 28px; }
    #theme-gitbook .gitbook-home-archive { display: inline-flex; align-items: center; gap: 8px; min-height: 36px; font-size: 12px; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-archive:hover { color: var(--gb-accent); }
    #theme-gitbook .gitbook-home-archive i { font-size: 10px; }
    #theme-gitbook .gitbook-home-posts { border-top: 1px solid var(--gb-line); }
    #theme-gitbook .gitbook-home-posts li { border-bottom: 1px solid var(--gb-line); }
    #theme-gitbook .gitbook-home-post { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 18px 0; }
    #theme-gitbook .gitbook-home-post-copy { min-width: 0; }
    #theme-gitbook .gitbook-home .gitbook-home-post-title { font-size: 16px; font-weight: 500; line-height: 26px; overflow-wrap: anywhere; }
    #theme-gitbook .gitbook-home-post-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 4px; font-size: 12px; line-height: 20px; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-post-meta time { font-variant-numeric: tabular-nums; }
    #theme-gitbook .gitbook-home-post > i { flex-shrink: 0; font-size: 11px; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-post:hover :is(.gitbook-home-post-title, i) { color: var(--gb-accent); }
    #theme-gitbook .gitbook-home-count { font-size: 12px; color: var(--gb-muted); font-variant-numeric: tabular-nums; }
    #theme-gitbook .gitbook-home-topics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 32px; border-top: 1px solid var(--gb-line); }
    #theme-gitbook .gitbook-home-topics li { min-width: 0; border-bottom: 1px solid var(--gb-line); }
    #theme-gitbook .gitbook-home-topics a { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 54px; padding: 12px 0; font-size: 14px; }
    #theme-gitbook .gitbook-home-topics a > span:first-child { overflow-wrap: anywhere; }
    #theme-gitbook .gitbook-home-topics a:hover { color: var(--gb-accent); }
    #theme-gitbook .gitbook-home-topic-count { display: inline-flex; align-items: center; gap: 12px; flex-shrink: 0; color: var(--gb-muted); font-size: 12px; font-variant-numeric: tabular-nums; }
    #theme-gitbook .gitbook-home-topic-count i { font-size: 10px; }
    #theme-gitbook .gitbook-home-empty { padding: 24px 0; color: var(--gb-muted); font-size: 14px; }
    #theme-gitbook .gitbook-home-back { margin-bottom: 24px; }
    #theme-gitbook .gitbook-home-category .gitbook-home-section-heading { margin-bottom: 28px; }
    #theme-gitbook .gitbook-home-outline { font-size: 13px; }
    #theme-gitbook .gitbook-home-outline p { margin-bottom: 12px; font-weight: 600; }
    #theme-gitbook .gitbook-home-outline a { display: block; width: fit-content; min-height: 36px; padding: 7px 0; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-outline a:hover { color: var(--gb-accent); }
    #theme-gitbook .gitbook-home-announcement { margin-top: 36px; border-top: 1px solid var(--gb-line); padding-top: 16px; }
    #theme-gitbook .gitbook-home-announcement summary { cursor: pointer; font-size: 12px; line-height: 24px; color: var(--gb-muted); }
    #theme-gitbook .gitbook-home-announcement summary:focus-visible { outline: 2px solid var(--gb-accent); outline-offset: 4px; }
    #theme-gitbook .gitbook-home-announcement[open] summary { margin-bottom: 12px; }
    @media (max-width: 767px) {
      #theme-gitbook .gitbook-home { padding: 40px 0 20px; }
      #theme-gitbook .gitbook-home-profile { gap: 18px; }
      #theme-gitbook .gitbook-home-avatar, #theme-gitbook .gitbook-home-avatar img { width: 64px; height: 64px; }
      #theme-gitbook .gitbook-home-avatar { border-radius: 12px; }
      #theme-gitbook .gitbook-home h1 { font-size: 28px; }
      #theme-gitbook .gitbook-home-welcome { margin-top: 6px; font-size: 14px; }
      #theme-gitbook .gitbook-home-actions { margin-top: 24px; gap: 12px 18px; }
      #theme-gitbook .gitbook-home-browse { min-height: 44px; }
      #theme-gitbook .gitbook-home-section { margin-top: 40px; }
      #theme-gitbook .gitbook-home-archive { min-height: 44px; }
      #theme-gitbook .gitbook-home-topics { grid-template-columns: minmax(0, 1fr); }
    }
  `}</style>
}
