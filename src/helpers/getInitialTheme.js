export function getInitialTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersTheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;

  if (savedTheme) {
    return savedTheme;
  } else if (prefersTheme) {
    return 'dark';
  } else {
    const hours = new Date().getHours();
    return hours < 6 || hours > 21 ? 'dark' : 'light';
  }
}
