document.addEventListener('DOMContentLoaded', function () {

  // Ambil elemen
  const loginForm    = document.getElementById('loginForm');
  const loginView    = document.getElementById('loginView');
  const successView  = document.getElementById('successView');
  const logoutBtn    = document.getElementById('logoutBtn');


  // TOGGLE SHOW / HIDE PASSWORD
  document.querySelectorAll('.toggle-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const input = document.getElementById(btn.getAttribute('data-target'));
      if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
      } else {
        input.type = 'password';
        btn.textContent = '👁';
      }
    });
  });


  // HANDLE FORM SUBMIT
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Cegah reload halaman

    // 1. Retrieve (ambil) data dari form
    const username   = document.getElementById('username').value.trim();
    const password   = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // 2. Validasi sederhana
    if (!username || !password) {
      alert('Username dan password tidak boleh kosong!');
      return;
    }
    if (password.length < 6) {
      alert('Password minimal 6 karakter!');
      return;
    }

    // 3. Simulasi loading
    const btnText   = loginForm.querySelector('.btn-text');
    const btnLoader = loginForm.querySelector('.btn-loader');
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');

    setTimeout(function () {

      // 4. Display (tampilkan) data ke halaman
      const waktu = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });

      document.getElementById('dispUser').textContent     = username;
      document.getElementById('dispRemember').textContent = rememberMe ? 'Ya' : 'Tidak';
      document.getElementById('dispTime').textContent     = waktu;

      // 5. Tampilkan success view, sembunyikan form
      loginView.classList.add('hidden');
      successView.classList.remove('hidden');

      // Reset loader
      btnText.classList.remove('hidden');
      btnLoader.classList.add('hidden');

    }, 1200);
  });


 
  // HANDLE TOMBOL KELUAR
  logoutBtn.addEventListener('click', function () {
    loginForm.reset();
    document.getElementById('password').type = 'password';
    loginForm.querySelector('.toggle-btn').textContent = '👁';

    successView.classList.add('hidden');
    loginView.classList.remove('hidden');
  });

});