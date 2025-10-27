
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const loginModal = document.getElementById("loginModal");
  const closeModal = document.getElementById("closeModal");
  const formLogin = document.getElementById("formLogin");
  const userNameSpan = document.getElementById("userName");

  loginBtn.addEventListener("click", () => {
    loginModal.style.display = "block";
  });

  closeModal.addEventListener("click", () => {
    loginModal.style.display = "none";
  });

  const credencialesCorrectas = [
    { login: "RomeoPuentes", password: "12345" }, 
    { login: "admin", password: "admin" },
    { login: "Alejandra", password: "abc123" }
  ];

  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const login = document.getElementById("login").value;
    const password = document.getElementById("password").value;

    const usuarioValido = credencialesCorrectas.find(
      (u) => u.login === login && u.password === password
    );

    if (usuarioValido) {
      alert("Login correcto ");

      localStorage.setItem("login", login);
      localStorage.setItem("password", password);

      userNameSpan.textContent = `${login}`;
      loginModal.style.display = "none";
    } else {
      alert("Usuario o contraseña incorrectos, ¿qué pasó master?");
    }
  });

  const usuarioGuardado = localStorage.getItem("login");
  if (usuarioGuardado) {
    userNameSpan.textContent = `${usuarioGuardado}`;
  }
});
