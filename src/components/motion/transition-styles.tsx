export function TransitionStyles() {
  return (
    <style>{`
    ::view-transition { pointer-events: none; }
    ::view-transition-group(root),
    ::view-transition-group(portfolio-grid),
    ::view-transition-group(.portfolio-page) { animation: none; }
    ::view-transition-old(root),
    ::view-transition-old(portfolio-grid) { display: none; }
    ::view-transition-new(root),
    ::view-transition-new(portfolio-grid) { animation: none; }
    ::view-transition-old(.portfolio-page) {
      animation: portfolio-page-out 160ms cubic-bezier(0.22, 1, 0.36, 1) both;
      mix-blend-mode: normal;
    }
    ::view-transition-new(.portfolio-page) {
      animation: portfolio-page-in 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
      mix-blend-mode: normal;
    }
    @keyframes portfolio-page-out {
      to { opacity: 0; filter: blur(3px); }
    }
    @keyframes portfolio-page-in {
      from { opacity: 0; filter: blur(3px); }
      to { opacity: 1; filter: blur(0); }
    }
    @media (prefers-reduced-motion: reduce) {
      ::view-transition-group(*),
      ::view-transition-old(*),
      ::view-transition-new(*) { animation-duration: 0s !important; animation-delay: 0s !important; }
    }
  `}</style>
  )
}
