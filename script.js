const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmarSenha");

const senhaMsg = document.getElementById("senhaMsg");
const confirmarMsg = document.getElementById("confirmarMsg");

const toggleSenha = document.getElementById("toggleSenha");
const toggleConfirmar = document.getElementById("toggleConfirmar");


function togglePassword(input, icon) {
    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

toggleSenha.addEventListener("click", () => {
    togglePassword(senha, toggleSenha);
});

toggleConfirmar.addEventListener("click", () => {
    togglePassword(confirmarSenha, toggleConfirmar);
});


senha.addEventListener("input", () => {
    if (senha.value.length < 8) {
        senha.classList.add("input-error");
        senha.classList.remove("input-success");
        senhaMsg.textContent = "A senha precisa ter pelo menos 8 caracteres.";
        senhaMsg.className = "error-message text-error";
    } else {
        senha.classList.remove("input-error");
        senha.classList.add("input-success");
        senhaMsg.textContent = "Senha válida ✔";
        senhaMsg.className = "error-message text-success";
    }
});

confirmarSenha.addEventListener("input", () => {
    if (confirmarSenha.value !== senha.value) {
        confirmarSenha.classList.add("input-error");
        confirmarSenha.classList.remove("input-success");
        confirmarMsg.textContent = "As senhas não coincidem.";
        confirmarMsg.className = "error-message text-error";
    } else if (confirmarSenha.value === "") {
        confirmarMsg.textContent = "";
        confirmarSenha.classList.remove("input-error", "input-success");
    } else {
        confirmarSenha.classList.remove("input-error");
        confirmarSenha.classList.add("input-success");
        confirmarMsg.textContent = "Senhas coincidem ✔";
        confirmarMsg.className = "error-message text-success";
    }
});

const telefone = document.getElementById("telefone");

telefone.addEventListener("input", function (e) {
    let value = e.target.value.replace(/\D/g, ""); // remove tudo que não for número

    if (value.length > 11) {
        value = value.slice(0, 11);
    }

    value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
    value = value.replace(/(\d{1})(\d{4})(\d{4})$/, "$1 $2-$3");

    e.target.value = value;
});
