const form = document.querySelector(".feedback-form");
const storageKey = "feedback-form-state";

let formData = {
  email: "",
  message: "",
};

const saved = localStorage.getItem(storageKey);

if (saved) {
    formData = JSON.parse(saved);

    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
}


form.addEventListener("input", e => {
    if (!e.target.name) return;

    formData.email = form.elements.email.value;
    formData.message = form.elements.message.value;

    localStorage.setItem(storageKey, JSON.stringify(formData));
});

form.addEventListener("submit", e => {
    if (form.elements.email.value !== "" && form.elements.message.value !== "") {
        e.preventDefault();
        console.log(formData);
        formData = {email: "", message: ""};
        localStorage.removeItem(storageKey);
        form.reset();
    } else {
        e.preventDefault();
        alert("Fill please all fields");
    }
});