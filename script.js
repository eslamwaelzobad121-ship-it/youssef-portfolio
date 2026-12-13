// Opens the certificate in a larger view
const dialog = document.getElementById('cert-dialog');
const opener = document.querySelector('[data-open-cert]');

opener.addEventListener('click', () => dialog.showModal());

// Clicking the dark area around the image closes it
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
