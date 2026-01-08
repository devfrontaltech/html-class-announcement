const copyElements = document.querySelectorAll(".copy");
const toast = document.getElementById("toast");

copyElements.forEach(el => {
    el.addEventListener("click", () => {
        const text = el.dataset.copy;

        navigator.clipboard.writeText(text).then(() => {
            toast.classList.add("show");

            setTimeout(() => {
                toast.classList.remove("show");
            }, 2000);
        });
    });
});
