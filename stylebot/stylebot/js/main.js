window.addEventListener('load', async () => {
  // Open DB first
  await openDB();

  const user = getCurrentUser();
  if (user) {app
    loginUser(user);
  } else {
    // Show bubbles first, then auth screen fades in
    runBubbleIntro(() => {
      const authEl = document.getElementById('auth-screen');
      authEl.style.display = 'flex';
      authEl.style.opacity = '0';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        authEl.style.opacity = '1';
      }));
    });
  }
});
