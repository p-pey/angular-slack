/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{html,ts}'],
    theme: {
      extend: {
        colors: {
          slack: {
            aubergine:       '#3f0e40',
            'aubergine-dark':'#350d36',
            'aubergine-lite':'#522653',
            hover:           '#350d36',
            active:          '#1164a3',
            'sidebar-text':  '#cdb1cf',
            green:           '#007a5a',
            blue:            '#1264a3',
            'blue-dark':     '#0b4c8c',
            red:             '#e01e5a',
            orange:          '#e8912d',
            text:            '#1d1c1d',
            'text-secondary':'#616061',
            'text-tertiary': '#868686',
            border:          '#e8e8e8',
            'border-light':  '#ebebeb',
            'bg-hover':      '#f8f8f8',
          },
        },
        fontFamily: {
          slack: ['Lato', 'Slack-Lato', 'sans-serif'],
        },
        fontSize: {
          'slack-xs':  '12px',
          'slack-sm':  '13px',
          'slack-base':'15px',
          'slack-lg':  '16px',
          'slack-xl':  '18px',
        },
      },
    },
    plugins: [],
  };
  