// Runs before first paint so the saved theme never flashes. Kept as a file so the CSP can forbid inline scripts.
;(function () {
  var saved = null
  try {
    saved = localStorage.getItem('theme')
  } catch {
    // Storage can be blocked; fall back to the light theme.
  }
  if (saved === 'dark') document.documentElement.classList.add('dark')
})()
