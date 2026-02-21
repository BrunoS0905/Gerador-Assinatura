// Formulário 
const inputName = document.getElementById("name")
const inputProfession = document.getElementById("profession")
const inputTelephone = document.getElementById("telephone")
const inputEmail = document.getElementById("email")
const inputLink = document.getElementById("link")

// Template 
const templeteName = document.getElementById("template-name")
const templateProfession = document.getElementById("template-profession");
const templateTelephone = document.getElementById("template-telephone");
const templateEmail = document.getElementById("template-email")
const templateLink = document.getElementById("template-link")

function updateName() {
    templeteName.textContent = inputName.value;
}
function updateProfession() {
    templateProfession.textContent = inputProfession.value;
}
function updateTelephone() {
    templateTelephone.textContent = inputTelephone.value;
}
function updateEmail() {
    templateEmail.textContent = inputEmail.value;
    templateEmail.href = "mailto" + inputEmail.value;
}

function updateLink() {
    let url = inputLink.value;

    // Se não começar com http ou https, adiciona automaticamente
    if (!url.startsWith("http")) {
        url = "https://" + url;
    }

    templateLink.textContent = inputLink.value;
    templateLink.href = url;
}

// Eventos 
inputName.addEventListener("input", updateName);
inputProfession.addEventListener("input", updateProfession);
inputTelephone.addEventListener("input", updateTelephone);
inputEmail.addEventListener("input", updateEmail);
inputLink.addEventListener("input", updateLink);


// Bloqueia o envio da input ao clicar Enter 
const form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();
});


// Copiar assinatura 
const btnCopy = document.getElementById("copy-signature");
const signature = document.getElementById("signature");

btnCopy.addEventListener("click", copySignature);

function copySignature() {
  const range = document.createRange();
  range.selectNode(signature);

  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);

  document.execCommand("copy");

  selection.removeAllRanges();

  alert("Assinatura copiada!");
}

// Atualiza imagem do perfil

const inputPhoto = document.getElementById("photo");
const templatePhoto = document.getElementById("template-photo");

inputPhoto.addEventListener("change", updatePhoto);

function updatePhoto(event) {
  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function(e) {
    templatePhoto.src = e.target.result;
  };

  reader.readAsDataURL(file);
}