

document.addEventListener("DOMContentLoaded", () => {
    const password = document.getElementById("password");
    const rules = document.getElementById("password-rules");
    const form = document.getElementById("loginForm");
    const error = document.getElementById("error");
  
    password.addEventListener("focus", () => {
      rules.style.display = "block";
    });
  
    password.addEventListener("blur", () => {
      rules.style.display = "none";
    });
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const pass = password.value;
  
      const valid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  
      if (!valid.test(pass)) {
        error.textContent = "Mot de passe invalide !";
      } else {
        window.location.href = "bureau.html"; 
      }
    });
  });
  
  