/* shared Tailwind setup: colours come from the theme variables in base.css, so light/dark is one attribute on <html> */
tailwind.config={
  darkMode:['selector','[data-theme="dark"]'],
  theme:{extend:{
    colors:{
      bg:'rgb(var(--bg-rgb) / <alpha-value>)',tile:'rgb(var(--tile-rgb) / <alpha-value>)',
      ink:'rgb(var(--ink-rgb) / <alpha-value>)',ink2:'rgb(var(--ink2-rgb) / <alpha-value>)',muted:'rgb(var(--muted-rgb) / <alpha-value>)',
      hair:'var(--hair)',hair2:'var(--hair2)',pale:'var(--pale)',
      burgundy:'#6d2737',silver:'#8a8d8f',pink:'#f57eb6',purple:'#7474c1',teal:'#5cb8b2',navy:'#1f2d4f'
    },
    fontFamily:{ar:['"Amiri mine"','"Geeza Pro"','serif'],serif:['"Cormorant Garamond"','Georgia','serif'],sans:['Inter','-apple-system','BlinkMacSystemFont','sans-serif']},
    transitionTimingFunction:{out:'cubic-bezier(.16,1,.3,1)'},
    screens:{xs:'420px'}
  }}
};
