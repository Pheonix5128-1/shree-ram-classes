@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --color-brand-red: var(--theme-color, #C0272D);
  --color-brand-offwhite: #FAF8F4;
}

body {
  background-color: var(--color-brand-offwhite);
  color: black;
  font-family: var(--font-sans);
}
