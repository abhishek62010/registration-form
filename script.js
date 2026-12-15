const form = document.querySelector("#registration-form");
const steps = Array.from(document.querySelectorAll(".form-step"));
const indicators = Array.from(document.querySelectorAll(".step-indicator"));
const stepCount = document.querySelector("#step-count");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const submitButton = document.querySelector("#submit-button");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");
const message = document.querySelector("#form-message");
let currentStep = 0;

function showStep(stepIndex) {
    currentStep = stepIndex;

    steps.forEach((step, index) => {
        step.hidden = index !== currentStep;
    });

    indicators.forEach((indicator, index) => {
        const isCurrent = index === currentStep;
        indicator.classList.toggle("is-active", isCurrent);
        indicator.classList.toggle("is-complete", index < currentStep);
        if (isCurrent) {
            indicator.setAttribute("aria-current", "step");
        } else {
            indicator.removeAttribute("aria-current");
        }
    });

    stepCount.textContent = `Step ${currentStep + 1} of ${steps.length}`;
    backButton.hidden = currentStep === 0;
    nextButton.hidden = currentStep === steps.length - 1;
    submitButton.hidden = currentStep !== steps.length - 1;
    message.textContent = "";
    message.classList.remove("success");
}

function validateCurrentStep() {
    const fields = steps[currentStep].querySelectorAll("input, select, textarea");
    const invalidField = Array.from(fields).find((field) => !field.checkValidity());

    if (invalidField) {
        invalidField.reportValidity();
        return;
    }

    return true;
}

backButton.addEventListener("click", () => {
    showStep(currentStep - 1);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateCurrentStep()) {
        return;
    }

    if (currentStep < steps.length - 1) {
        showStep(currentStep + 1);
        return;
    }

    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPassword.reportValidity();
        return;
    }

    confirmPassword.setCustomValidity("");
    message.textContent = "All steps are complete. Connect a backend to save the registration.";
    message.classList.add("success");
});

confirmPassword.addEventListener("input", () => {
    confirmPassword.setCustomValidity("");
    message.textContent = "";
    message.classList.remove("success");
});

showStep(0);
