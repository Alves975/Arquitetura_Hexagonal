const root = document.documentElement;
const themeToggle = document.querySelector("[data-theme-toggle]");
const signupForm = document.querySelector("[data-signup-form]");
const statusElement = document.querySelector("[data-form-status]");
const sections = document.querySelectorAll(".reveal");

function getPreferredTheme() {
    const savedTheme = window.localStorage.getItem("hx-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function applyTheme(theme) {
    root.dataset.theme = theme;
    window.localStorage.setItem("hx-theme", theme);
}

function setStatus(message, type = "") {
    if (!statusElement) return;

    statusElement.textContent = message;
    statusElement.classList.remove("is-success", "is-error");

    if (type) {
        statusElement.classList.add(type);
    }
}

applyTheme(getPreferredTheme());

themeToggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.18,
    }
);

sections.forEach((section) => observer.observe(section));

signupForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!(signupForm instanceof HTMLFormElement)) return;

    const submitButton = signupForm.querySelector('button[type="submit"]');
    const formData = new FormData(signupForm);
    const payload = {
        nome: String(formData.get("nome") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        senha: String(formData.get("senha") ?? ""),
    };

    if (!payload.nome || !payload.email || !payload.senha) {
        setStatus("Preencha todos os campos antes de enviar.", "is-error");
        return;
    }

    submitButton?.setAttribute("disabled", "disabled");
    setStatus("Enviando cadastro...");

    try {
        const response = await fetch("/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const body = await response.json().catch(() => ({}));

        if (!response.ok) {
            const message = typeof body.erro === "string"
                ? body.erro
                : "Nao foi possivel concluir o cadastro.";

            throw new Error(message);
        }

        setStatus(
            typeof body.mensagem === "string"
                ? body.mensagem
                : "Usuario registrado com sucesso.",
            "is-success"
        );
        signupForm.reset();
    } catch (error) {
        const message = error instanceof Error
            ? error.message
            : "Erro inesperado ao enviar cadastro.";

        setStatus(message, "is-error");
    } finally {
        submitButton?.removeAttribute("disabled");
    }
});
