import { drawExercise } from "./figures.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const picker = document.querySelector(".workout fieldset");
const halfRep = 2000;
const repetitions = 3;

function demonstration(panel) {
    const exercise = Number(panel.dataset.exercise);
    const canvas = panel.querySelector("canvas");
    const button = panel.querySelector("button");
    const icon = button.querySelector("path");
    const title = canvas.getAttribute("aria-label");
    let person = picker.querySelector(":checked").value;
    let timer = null;
    let elapsed = 0;
    let previous;
    let pendingPreview = true;
    let visible = false;

    function stop() {
        pendingPreview = false;
        clearInterval(timer);
        timer = null;
        icon.setAttribute("d", "M7 4v16l13-8z");
        button.setAttribute("aria-label", "Play " + title);
        drawExercise(canvas, exercise, person, 0);
    }

    function tick() {
        const now = performance.now();
        // A suspended tab or a slow frame must not skip whole repetitions.
        if (!document.hidden) elapsed += Math.min(150, now - previous);
        previous = now;
        if (elapsed >= repetitions * 2 * halfRep) {
            stop();
            return;
        }
        const amount = (1 - Math.cos(Math.PI * elapsed / halfRep)) / 2;
        drawExercise(canvas, exercise, person, amount);
    }

    function play() {
        pendingPreview = false;
        elapsed = 0;
        previous = performance.now();
        icon.setAttribute("d", "M5 5h14v14H5z");
        button.setAttribute("aria-label", "Stop " + title);
        timer = setInterval(tick, 1000 / 30);
    }

    function preview() {
        if (visible && pendingPreview && !reducedMotion.matches) play();
    }

    panel.addEventListener("click", () => {
        if (timer === null) play();
        else stop();
    });
    reducedMotion.addEventListener("change", stop);
    picker.addEventListener("change", event => {
        person = event.target.value;
        stop();
        pendingPreview = true;
        preview();
    });
    drawExercise(canvas, exercise, person, 0);
    button.hidden = false;
    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.4;
        preview();
    }, { threshold: 0.4 });
    observer.observe(panel);
}

document.querySelectorAll(".demo").forEach(demonstration);
picker.hidden = false;
