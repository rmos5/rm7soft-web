const picker = document.querySelector(".workout fieldset");

// Keep the original file in memory. A fresh data URL for each play restarts
// the browser's GIF decoder without another network request.
function dataURL(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
    });
}

function demonstration(panel) {
    const image = panel.querySelector("img");
    let request;
    let animation;
    let replay = 0;

    async function select(person) {
        request?.abort();
        request = new AbortController();
        const { signal } = request;
        const url = `media/${person}-${panel.dataset.exercise}.gif`;
        panel.disabled = true;
        try {
            const response = await fetch(url, { signal });
            if (!response.ok) throw new Error(`Cannot load ${url}`);
            const gif = await response.blob();
            const [still, source] = await Promise.all([createImageBitmap(gif), dataURL(gif)]);
            try {
                if (signal.aborted) return;
                const poster = document.createElement("canvas");
                poster.width = still.width;
                poster.height = still.height;
                poster.getContext("2d").drawImage(still, 0, 0);
                image.src = poster.toDataURL();
                animation = source;
                panel.disabled = false;
            } finally {
                still.close();
            }
        } catch (error) {
            if (signal.aborted) return;
            image.removeAttribute("src");
            console.error(error);
        }
    }

    panel.addEventListener("click", () => {
        // Each non-looping GIF already contains three complete repetitions.
        image.src = animation.replace(";base64,", `;replay=${++replay};base64,`);
    });
    picker.addEventListener("change", event => select(event.target.value));
    select(picker.querySelector(":checked").value);
}

document.querySelectorAll(".demo").forEach(demonstration);
picker.hidden = false;
