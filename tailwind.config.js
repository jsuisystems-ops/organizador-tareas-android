/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#F9FAFB',
        surface: '#FFFFFF',
        'text-primary': '#111827',
        'text-secondary': '#6B7280',
        'text-disabled': '#D1D5DB',
        border: '#E5E7EB',
        'priority-urgent': '#EF4444',
        'priority-urgent-bg': '#FEF2F2',
        'priority-normal': '#F59E0B',
        'priority-normal-bg': '#FFFBEB',
        'priority-later': '#3B82F6',
        'priority-later-bg': '#EFF6FF',
        'priority-memo': '#9CA3AF',
        'priority-memo-bg': '#F9FAFB',
        'completed-text': '#9CA3AF',
        'completed-bg': '#F3F4F6',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
};
