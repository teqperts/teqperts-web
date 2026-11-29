// Shared Tailwind theme tokens aligned with Cellventory's Monochromatic Brushed Metal & Obsidian Canvas theme
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        obsidian: '#141821',
        surface: '#1B202B',
        elevated: '#232938',
        subtle: '#0F131A',
        silver: {
          DEFAULT: '#E2E8F0',
          light: '#F8FAFC',
          dark: '#CBD5E1',
          muted: '#94A3B8',
        },
        steel: '#64748B',
      },
    },
  },
};
