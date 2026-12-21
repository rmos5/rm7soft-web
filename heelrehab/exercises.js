// The original GIFs play once, each for 12 seconds. Restart only on request
// or when a new demonstrator is selected. Keep a still frame for reduced motion.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const picker = document.querySelector(".workout fieldset");

function demonstration(panel) {
    const image = panel.querySelector("img");
    const button = panel.querySelector("button");
    const icon = button.querySelector("path");
    const still = document.createElement("canvas");
    still.setAttribute("aria-hidden", "true");
    panel.prepend(still);
    let timer;
    let visible = false;

    function stop() {
        clearTimeout(timer);
        timer = null;
        image.hidden = true;
        still.hidden = false;
        icon.setAttribute("d", "M7 4v16l13-8z");
        button.setAttribute("aria-label", "Play " + image.alt);
    }

    function play() {
        clearTimeout(timer);
        image.src = image.src;
        image.hidden = false;
        still.hidden = true;
        icon.setAttribute("d", "M5 5h14v14H5z");
        button.setAttribute("aria-label", "Stop " + image.alt);
        timer = setTimeout(stop, 12000);
    }

    function display() {
        still.width = image.naturalWidth;
        still.height = image.naturalHeight;
        still.getContext("2d").drawImage(image, 0, 0);
        button.hidden = false;
        stop();
        if (visible && !reducedMotion.matches) play();
    }

    function select(person) {
        clearTimeout(timer);
        button.hidden = true;
        image.hidden = true;
        image.addEventListener("load", display, { once: true });
        image.src = "media/" + person + "-" + panel.dataset.exercise + ".gif";
    }

    panel.addEventListener("click", () => {
        if (button.hidden) return;
        if (timer) stop();
        else play();
    });
    reducedMotion.addEventListener("change", stop);
    image.hidden = true;
    if (image.complete && image.naturalWidth) display();
    else image.addEventListener("load", display, { once: true });

    const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
            visible = true;
            if (!button.hidden && !reducedMotion.matches) play();
            observer.disconnect();
        }
    }, { threshold: 0.4 });
    observer.observe(panel);
    return select;
}

const previews = Array.from(document.querySelectorAll(".demo"), demonstration);
picker.addEventListener("change", event => previews.forEach(select => select(event.target.value)));
picker.hidden = false;
