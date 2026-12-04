window.addEventListener('DOMContentLoaded', function() {
  const ulogovani = localStorage.getItem('ulogovaniKorisnik');
  const navNalog = document.getElementById('nav-nalog');

  if (ulogovani && navNalog) {
    navNalog.innerHTML = `
      <span style="color: #cbd5e1; margin-right: 12px;">
        Zdravo, <a href="profil.html" style="color: #93c5fd; font-weight: bold; text-decoration: underline;">${ulogovani}</a>
      </span>
      <a href="#" onclick="odjaviSe(event)" style="color: #fca5a5;">Odjavi se</a>
    `;
  }
});

function odjaviSe(e) {
  e.preventDefault();
  localStorage.removeItem('ulogovaniKorisnik');
  window.location.href = 'ulogujse.html';
}