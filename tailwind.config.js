export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D50404',
          light: '#F8F0F0',
          dark: '#2A0B0B',
        },
      },
      boxShadow: {
        soft: '0 20px 50px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
