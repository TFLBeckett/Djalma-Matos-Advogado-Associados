const DESTINATION_EMAIL = "djalmamatosadvogadosassociados@gmail.com";
const FORM_ENDPOINT_AJAX = `https://formsubmit.co/ajax/${DESTINATION_EMAIL}`;
const FORM_ENDPOINT_POST = `https://formsubmit.co/${DESTINATION_EMAIL}`;

function setupMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("form-status");
  const defaultButtonText = button?.dataset.defaultText || "Enviar mensagem";
  form.setAttribute("action", FORM_ENDPOINT_POST);

  const setStatus = (message, isError = false) => {
    if (!status) return;
    status.textContent = message;
    status.style.color = isError ? "#b91c1c" : "#1f5f3d";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const payload = {
      nome: (formData.get("nome") || "").toString().trim(),
      email: (formData.get("email") || "").toString().trim(),
      assunto: (formData.get("assunto") || "").toString().trim(),
      mensagem: (formData.get("mensagem") || "").toString().trim(),
      _subject: "Novo contato pelo site - Djalma Matos Advogado & Associados",
      _captcha: "false",
      _template: "table",
      _replyto: (formData.get("email") || "").toString().trim(),
    };

    try {
      if (button) {
        button.disabled = true;
        button.textContent = "Enviando...";
      }
      setStatus("Enviando sua mensagem...");

      const response = await fetch(FORM_ENDPOINT_AJAX, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      const isSuccess = result?.success === true || result?.success === "true";
      if (!response.ok || !isSuccess) {
        throw new Error("Falha no envio.");
      }

      setStatus("Mensagem enviada com sucesso. Em breve entraremos em contato.");
      form.reset();
    } catch (error) {
      setStatus("Falha no envio rapido. Tentando envio alternativo...", true);
      form.submit();
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = defaultButtonText;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupContactForm();
});
