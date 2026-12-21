// Profile figures in local joint coordinates. Each exercise uses the same
// normalized movement, from the resting position (0) to full extension (1).
const ink = "#343137";
const skin = "#f3bd92", shade = "#d88b68";
const tights = "#454556", seam = "#303040", fabric = "#5b5c6e";
const teal = "#11717b", fold = "#094c59", sheen = "#32959b";
const rad = Math.PI / 180;
const paths = new Map();

function paint(c, d, fill, stroke = ink, width = 1.1) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    const path = paths.get(d);
    if (fill) {
        c.fillStyle = fill;
        c.fill(path);
    }
    if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = width;
        c.stroke(path);
    }
}

function at(c, [x, y], angle, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    draw();
    c.restore();
}

// Point the local positive Y axis along the bone, keeping the cross section.
function bone(c, a, b, length, draw) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    at(c, a, Math.atan2(-dx, dy), () => {
        c.scale(1, Math.hypot(dx, dy) / length);
        draw();
    });
}

function bend(a, b, first, second, side) {
    const x = b[0] - a[0], y = b[1] - a[1], length = Math.hypot(x, y);
    const along = (length * length + first * first - second * second) / (2 * length);
    const offset = side * Math.sqrt(Math.max(0, first * first - along * along));
    return [a[0] + (x * along - y * offset) / length, a[1] + (y * along + x * offset) / length];
}

function head(c, woman, older) {
    const hair = older ? "#adb8c3" : woman ? "#56372e" : "#462d26";
    const shadow = older ? "#728191" : "#301e1e";
    const shine = older ? "#f5f4ec" : "#976346";
    if (woman) {
        paint(c, "M-9 -34 C-30 -38 -17 -11 -28 -11 Q-24 -8 -21 -10 L-22 -8 C-8 -10 -19 -28 -7 -28Z", hair);
        paint(c, "M-11 -31 Q-18 -32 -19 -21 T-24 -12 M-12 -29 C-18 -25 -13 -14 -20 -10", null, shadow, 1.2);
        paint(c, "M-14 -32 C-22 -32 -19 -23 -22 -18", null, shine, 1.1);
        paint(c, "M-12 -34L-13 -28", null, fold, 2.8);
    }
    paint(c, "M-8 -5 Q-2 -12 -6 -21 C-13 -27 -6 -44 6 -43 Q19 -43 18 -29 L21 -24 Q22 -22 18 -22 L18 -19 L17 -18 Q18 -13 14 -13 L9 -13 L7 1Z", skin);
    paint(c, "M-4 -24 Q0 -16 10 -13 L8 -9 L4 -6 Q4 -15 -5 -16Z", shade, null);
    paint(c, "M5 -16 L10 -13", null, "#8f5643", .75);
    if (woman) {
        paint(c, "M-5 -14 C-13 -23 -15 -35 -6 -42 Q2 -49 13 -43 Q18 -41 18 -36 Q13 -38 11 -39 Q10 -33 3 -27 L1 -23 Q-5 -24 -5 -14Z", hair);
        paint(c, "M11 -39 Q5 -33 -9 -32 M8 -41 Q3 -37 -9 -36 M-9 -29 Q-6 -28 4 -32", null, shine, .95);
        paint(c, "M-8 -25 Q-2 -25 6 -31 M-8 -22 L-4 -23", null, shadow, .9);
    } else {
        paint(c, "M-5 -16 Q-12 -25 -10 -33 Q-10 -40 -3 -42 L-5 -44 Q0 -44 4 -45 C12 -49 21 -43 19 -38 Q17 -35 10 -37 Q6 -35 6 -27 L3 -26 Q0 -25 -2 -22 L-3 -17Z", hair);
        paint(c, "M-7 -32 Q-6 -39 2 -40 Q11 -44 16 -40 M-6 -27 Q-5 -35 2 -36", null, shine, 1.1);
        paint(c, "M-6 -21 Q-7 -29 -1 -32 M6 -42 Q14 -45 17 -41", null, shadow, 1);
    }
    paint(c, "M4 -27 C0 -32 -3 -26 1 -23 L3 -22", skin, "#985a46", .85);
    paint(c, "M1 -26 Q1 -28 3 -26", null, "#b56852", .75);
    paint(c, "M10 -31 Q13 -33 16 -31", null, shadow, 1.3);
    paint(c, "M11 -28 Q13 -29 15 -28 M14 -28 L14 -26.6", null, ink, 1.3);
    paint(c, "M17.5 -19 Q15.5 -18 13 -20", null, "#923f3a", 1);
    paint(c, "M17 -24 L16 -23", null, "#bb7459", .7);
    if (older) paint(c, "M9 -27 L7 -26 M9 -25 L8 -24 M14 -22 Q11 -21 11 -18 M5 -18 L8 -16", null, "#b97459", .7);
}

function shirt(c, woman) {
    paint(c, woman
        ? "M-9 -7 Q-2 -2 8 -4 C10 6 25 12 16 24 Q10 40 17 52 L-14 55 Q-11 38 -15 24 Q-20 1 -9 -7Z"
        : "M-9 -8 Q1 -2 9 -4 C18 10 18 17 16 23 L14 40 L16 53 L-15 54 Q-13 41 -17 22 Q-21 -2 -9 -8Z", teal);
    paint(c, "M-12 5 Q-5 24 11 26 L-4 23 Q-9 37 -5 43 L6 49 L-12 46 Q-12 30 -15 22Z", fold, null);
    paint(c, "M-12 48 L-5 46 M15 42 L3 45 M-8 -5 Q0 0 8 -2", null, fold, 1.3);
    paint(c, "M-6 10 Q5 20 12 18 L6 15 M6 30 L11 29", null, sheen, 1.5);
}

function leg(c, hip, knee, ankle, angle, standing = false) {
    // The ball of a weight-bearing foot stays on its support as the heel lifts.
    at(c, ankle, angle, () => {
        paint(c, "M-5 -4 C-5 2 -11 8 -5 10 Q0 11 6 9 Q10 8 16 10 L20 10 L20 4 L15 2 Q7 -1 5 -4", skin);
        paint(c, "M-6 6 Q-2 9 4 7 Q12 6 17 9 L22 9 L15 9 Q10 7 6 8 Q-4 11 -6 8Z", shade, null);
        paint(c, "M0 2 Q-2 2 -2 0", null, "#b76c50", .75);
        at(c, [20, 10], standing ? -angle : 0, () => {
            paint(c, "M-3 -7 Q0 -6 5 -5 Q12 -5 12 -2 Q12 0 9 0 H-2", skin);
            paint(c, "M6 -5 L5 -3 M9 -4 L8 -3", null, "#b76c50", .75);
        });
    });
    bone(c, knee, ankle, 54, () => {
        paint(c, "M-9 10 C-10 24 -5 27 -5 54 Q0 56 5 54 L8 17 L8 10Z", skin, null);
        paint(c, "M-9 12 Q-9 24 -5 35 L-4 51 L-2 46 Q-2 23 -4 13Z", shade, null);
        paint(c, "M-9 10 C-10 24 -5 27 -5 54 M5 53 L8 17", null);
        paint(c, "M-9 -3 Q-15 10 -10 23 Q1 26 10 23 L10 0 Q7 -10 -3 -10Z", tights);
        paint(c, "M-10 20 Q0 23 10 20 M-10 6 L-3 9", null, seam);
        paint(c, "M5 5 L6 16", null, fabric, 2.4);
    });
    bone(c, hip, knee, 54, () => {
        paint(c, "M-16 -6 Q-22 8 -11 33 L-9 55 Q-7 61 2 61 Q11 61 11 53 Q14 39 15 13 Q20 -7 8 -11 Q-9 -17 -16 -6Z", tights, null);
        paint(c, "M-9 55 Q-11 43 -12 32 Q-21 8 -16 -6 Q-9 -17 8 -11 Q20 -7 15 13 Q14 39 11 53 Q11 59 6 60", null);
        paint(c, "M-14 0 Q-16 9 -6 34 L-6 21 L-1 35 L-4 15Z", seam, null);
        paint(c, "M5 8 Q12 8 10 28 L7 46 Q4 38 5 8Z", fabric, null);
        if (!standing) paint(c, "M-7 50 L-2 54 M-7 54 L-4 56", null, seam, 1);
    });
}

function arm(c, shoulder, elbow, wrist, handAngle, grip) {
    bone(c, elbow, wrist, 34, () => {
        paint(c, "M-6 0 Q-9 6 -4 34 L4 34 Q9 12 6 0 Q0 -11 -6 0Z", skin);
        paint(c, "M-6 1 Q-7 14 -3 33 L-2 29 Q-4 6 0 5Z", shade, null);
    });
    bone(c, shoulder, elbow, 36, () => {
        paint(c, "M-8 9 L-6 36 C-6 44 6 44 6 36 L8 9Z", skin, null);
        paint(c, "M-8 9 L-6 36 M6 36 L8 9", null);
        paint(c, "M-7 12 L-5 36 L-3 38 L-4 12Z", shade, null);
        paint(c, "M-10 15 C-14 -17 15 -16 10 15 Q0 12 -10 15Z", teal);
        paint(c, "M-9 12 Q-10 2 -6 -3 Q-7 9 2 12Z", fold, null);
        paint(c, "M-1 -5 Q6 -5 7 5", null, sheen, 2);
    });
    at(c, wrist, handAngle, () => {
        if (grip) {
            paint(c, "M-3 -3 Q2 -9 7 -6 L10 -4 Q13 -1 8 5 Q5 8 -3 3", skin);
            paint(c, "M3 -3 Q9 -4 8 -1 L6 4 M2 4 L3 1", null, "#a96047", .9);
        } else {
            paint(c, "M-3 -3 Q2 -4 6 -3 L14 -1 Q17 1 14 2 L7 2 Q2 5 -3 3", skin);
            paint(c, "M5 0 L13 1 M1 1 L7 2", null, "#b76c50", .7);
        }
    });
}

function support(c, step) {
    if (step) {
        paint(c, "M151 20 L163 15 V253 H151Z", "#a9baba");
        paint(c, "M151 21 V235", null, "#73858b", 2);
        paint(c, "M87 235 H158 L166 243 V257 H151 L147 250 H95 L91 257 H79 V243Z", "#396787");
        paint(c, "M87 235 H158 L166 243 H79Z", "#6699aa");
        paint(c, "M89 237 H156", null, "#b2cfd2", 1.5);
    } else {
        paint(c, "M93 137 H100 L105 254 H99Z M118 137 H124 L127 254 H121Z M147 191 H153 L158 254 H152Z", "#956349");
        paint(c, "M93 137 L124 134 V151 L94 154Z M96 190 H153 L161 196 H102Z", "#c3946b");
        paint(c, "M101 195 H161 V201 H101Z M102 201 H109 L107 255 H101Z M154 201 H161 L164 255 H158Z", "#ac7752");
        paint(c, "M98 141 L119 139 M105 194 H151", null, "#e5ba85", 1.5);
    }
}

function standing(c, step, amount, woman, older) {
    const floor = step ? 235 : 255;
    const ball = step ? 94 : 70;
    const angle = 38 * rad * amount;
    const ankle = [ball - 20 * Math.cos(angle) + 10 * Math.sin(angle),
        floor - 20 * Math.sin(angle) - 10 * Math.cos(angle)];
    const hip = step ? [71 + 6 * amount, ankle[1] - 106] : [37 + 6 * amount, ankle[1] - 91];
    const knee = bend(hip, ankle, 54, 54, -1);
    const shoulder = [hip[0] + (step ? 10 : 14), hip[1] - 58];
    const wrist = step ? [148, 79] : [101, 133];
    const elbow = bend(shoulder, wrist, 36, 36, 1);
    const palm = step ? -Math.PI / 2 : 0;
    paint(c, step ? "M70 258 H169" : "M34 256 H168", null, "#aec9bc", 2);
    support(c, step);
    at(c, [4, -2], 0, () => leg(c, hip, knee, ankle, angle, true));
    at(c, step ? [0, -4] : [6, -2], 0, () => arm(c, shoulder, elbow, wrist, palm, false));
    leg(c, hip, knee, ankle, angle, true);
    at(c, shoulder, 0, () => head(c, woman, older));
    bone(c, shoulder, hip, 58, () => shirt(c, woman));
    arm(c, shoulder, elbow, wrist, palm, false);
}

function bandExercise(c, amount, woman, older) {
    const shoulder = [75, 110], hip = [144, 117], ankle = [257, 42];
    const knee = bend(hip, ankle, 69, 67, -1);
    const angle = (-98 + 62 * amount) * rad;
    const grip = [131, 80];
    paint(c, "M12 128 H280 L294 136 Q297 141 292 141 H6 Q1 141 4 137Z", "#8793a1");
    paint(c, "M9 138 H289", null, "#b1bfcb", 2);
    paint(c, "M19 134 Q9 107 25 101 L47 100 Q61 102 57 133Z", "#fffdf3");
    paint(c, "M56 133 H26 Q17 132 21 121 Q22 116 31 116 L49 116 Q55 116 54 124 Q54 129 47 129 L29 129 Q24 128 26 122 L48 122", null, "#9d9a9d", 1.5);
    leg(c, hip, [201, 69], [231, 125], 0);
    arm(c, [75, 101], [94, 116], [126, 78], -.9, true);
    leg(c, hip, knee, ankle, angle);
    at(c, shoulder, -63 * rad, () => head(c, woman, older));
    bone(c, shoulder, hip, 58, () => shirt(c, woman));

    // Both edges of the elastic stay attached to the forefoot as it rotates.
    const tip = [ankle[0] + 20 * Math.cos(angle) - 10 * Math.sin(angle),
        ankle[1] + 20 * Math.sin(angle) + 10 * Math.cos(angle)];
    c.beginPath();
    c.moveTo(...grip);
    c.lineTo(...tip);
    for (const [width, color] of [[8, "#794a22"], [6, "#ffc438"], [2, "#ffe179"]]) {
        c.strokeStyle = color;
        c.lineWidth = width;
        c.stroke();
    }
    arm(c, shoulder, [101, 125], [129, 83], -.85, true);
}

export function drawExercise(canvas, exercise, person, amount) {
    const band = exercise === 1, step = exercise === 3;
    const woman = person.endsWith("-woman"), older = person.startsWith("older-");
    const c = canvas.getContext("2d");
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.save();
    c.lineJoin = c.lineCap = "round";
    // Match the direction of each original demonstration.
    if (band !== woman) {
        c.translate(canvas.width, 0);
        c.scale(-1, 1);
    }
    if (band) {
        c.scale(canvas.width / 300, canvas.height / 146);
        bandExercise(c, amount, woman, older);
    } else {
        c.scale(canvas.width / 154, canvas.height / (step ? 264 : 234));
        c.translate(step ? -34 : -20, step ? 0 : -28);
        standing(c, step, amount, woman, older);
    }
    c.restore();
}
