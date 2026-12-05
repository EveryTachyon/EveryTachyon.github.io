function normalizeSearchText(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase();
}

document.querySelectorAll("[data-search-input]").forEach((input) => {
    const list = document.getElementById(input.getAttribute("aria-controls"));
    if (!list) return;

    const entries = [...list.children].filter((child) => child.matches(".entry"));
    const emptyState = list.querySelector(".search-empty");

    function updateResults() {
        const query = normalizeSearchText(input.value.trim());
        let matchCount = 0;

        entries.forEach((entry) => {
            const matches = normalizeSearchText(entry.textContent).includes(query);
            entry.hidden = !matches;
            if (matches) matchCount++;
        });

        if (!emptyState) return;

        if (entries.length === 0) {
            emptyState.hidden = false;
            emptyState.textContent = emptyState.dataset.emptyMessage;
            return;
        }

        emptyState.hidden = query.length === 0 || matchCount > 0;
        emptyState.textContent = "No matching results found.";
    }

    input.addEventListener("input", updateResults);
    updateResults();
});

const imageViewer = document.querySelector("[data-image-viewer]");

if (imageViewer && typeof imageViewer.showModal === "function") {
    const viewerImage = imageViewer.querySelector("[data-image-viewer-image]");
    const closeButton = imageViewer.querySelector("[data-image-viewer-close]");

    document.addEventListener("click", (event) => {
        const trigger = event.target instanceof Element ? event.target.closest("[data-image-view]") : null;
        const image = trigger && trigger.querySelector("img");
        if (!image || !viewerImage) return;

        viewerImage.src = image.src;
        viewerImage.alt = image.alt;
        imageViewer.showModal();
    });

    if (closeButton) closeButton.addEventListener("click", () => imageViewer.close());
    imageViewer.addEventListener("click", (event) => {
        if (event.target === imageViewer) imageViewer.close();
    });
}