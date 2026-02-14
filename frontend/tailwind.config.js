module.exports = {
  content: [
    './components/**/*.{vue,js}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#16344E',
        'primary-dark': '#0D1F2D',
        'accent': '#C9A955',
        'primary-light': '#2A4A66',
        'accent-light': '#D4B866'
      }
    }
  },
  plugins: []
}