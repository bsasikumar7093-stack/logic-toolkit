/* =========================================================
   DLD TOOLKIT
   COMPLETE UPDATED APP.JS
   =========================================================
   FEATURES
   ---------------------------------------------------------
   1. Number-system converters
   2. Detailed conversion explanations
   3. Boolean expression simplifier
   4. Boolean expression -> truth table
   5. Boolean expression -> K-Map
   6. 2-5 variable K-Map
   7. Gray-code K-Map display
   8. K-Map group analysis
   9. Simplified SOP
   10. Simplified POS
   11. Canonical SOP / POS
   12. Logic Gate Simulator
   13. Decoder
   14. Encoder
   15. Truth Table Generator
   16. Favorites
   17. Search
   18. Theme
   19. Copy
   20. Reset
   21. Detailed answer explanations
========================================================= */

"use strict";


/* =========================================================
   TOOL DATABASE
========================================================= */

const TOOLS = [

    /* ================= NUMBER SYSTEMS ================= */

    {
        id: "dec-bin",
        name: "Decimal → Binary",
        cat: "number",
        icon: "fa-arrow-right-arrow-left",
        type: "converter",
        desc: "Convert decimal numbers to binary."
    },

    {
        id: "bin-dec",
        name: "Binary → Decimal",
        cat: "number",
        icon: "fa-arrow-right-arrow-left",
        type: "converter",
        desc: "Convert binary numbers to decimal."
    },

    {
        id: "dec-oct",
        name: "Decimal → Octal",
        cat: "number",
        icon: "fa-hashtag",
        type: "converter",
        desc: "Convert decimal numbers to octal."
    },

    {
        id: "oct-dec",
        name: "Octal → Decimal",
        cat: "number",
        icon: "fa-hashtag",
        type: "converter",
        desc: "Convert octal numbers to decimal."
    },

    {
        id: "dec-hex",
        name: "Decimal → Hexadecimal",
        cat: "number",
        icon: "fa-code",
        type: "converter",
        desc: "Convert decimal numbers to hexadecimal."
    },

    {
        id: "hex-dec",
        name: "Hexadecimal → Decimal",
        cat: "number",
        icon: "fa-code",
        type: "converter",
        desc: "Convert hexadecimal numbers to decimal."
    },

    {
        id: "bin-hex",
        name: "Binary → Hexadecimal",
        cat: "number",
        icon: "fa-code-branch",
        type: "converter",
        desc: "Convert binary numbers to hexadecimal."
    },

    {
        id: "hex-bin",
        name: "Hexadecimal → Binary",
        cat: "number",
        icon: "fa-code-branch",
        type: "converter",
        desc: "Convert hexadecimal numbers to binary."
    },

    {
        id: "bin-oct",
        name: "Binary → Octal",
        cat: "number",
        icon: "fa-layer-group",
        type: "converter",
        desc: "Convert binary numbers to octal."
    },

    {
        id: "oct-bin",
        name: "Octal → Binary",
        cat: "number",
        icon: "fa-layer-group",
        type: "converter",
        desc: "Convert octal numbers to binary."
    },

    {
        id: "ones",
        name: "1's Complement",
        cat: "number",
        icon: "fa-rotate",
        type: "converter",
        desc: "Find the one's complement."
    },

    {
        id: "twos",
        name: "2's Complement",
        cat: "number",
        icon: "fa-rotate",
        type: "converter",
        desc: "Find the two's complement."
    },

    {
        id: "add",
        name: "Binary Addition",
        cat: "number",
        icon: "fa-plus",
        type: "converter",
        desc: "Add two binary numbers."
    },

    {
        id: "sub",
        name: "Binary Subtraction",
        cat: "number",
        icon: "fa-minus",
        type: "converter",
        desc: "Subtract two binary numbers."
    },

    {
        id: "gray",
        name: "Gray Code Converter",
        cat: "number",
        icon: "fa-wave-square",
        type: "converter",
        desc: "Convert binary numbers to Gray code."
    },

    {
        id: "bcd",
        name: "BCD Converter",
        cat: "number",
        icon: "fa-table-cells",
        type: "converter",
        desc: "Convert decimal digits to BCD."
    },


    /* ================= DIGITAL LOGIC ================= */

    {
        id: "boolean",
        name: "Boolean Simplifier",
        cat: "logic",
        icon: "fa-diagram-project",
        type: "boolean",
        desc: "Simplify Boolean expressions."
    },

    {
        id: "kmap",
        name: "K-Map Solver",
        cat: "logic",
        icon: "fa-table-cells-large",
        type: "kmap",
        desc: "Solve 2–5 variable K-Maps with SOP and POS."
    },

    {
        id: "truth",
        name: "Truth Table Generator",
        cat: "logic",
        icon: "fa-table",
        type: "truth",
        desc: "Generate complete Boolean truth tables."
    },

    {
        id: "soppos",
        name: "SOP / POS Converter",
        cat: "logic",
        icon: "fa-list",
        type: "soppos",
        desc: "Generate canonical SOP and POS expressions."
    },

    {
        id: "gates",
        name: "Logic Gate Simulator",
        cat: "logic",
        icon: "fa-microchip",
        type: "gates",
        desc: "Simulate logic gates with up to 5 inputs."
    },

    {
        id: "decoder",
        name: "Decoder",
        cat: "logic",
        icon: "fa-network-wired",
        type: "decoder",
        desc: "Generate decoder truth tables."
    },

    {
        id: "encoder",
        name: "Encoder",
        cat: "logic",
        icon: "fa-right-to-bracket",
        type: "encoder",
        desc: "Generate encoder truth tables."
    }
];


/* =========================================================
   STATE
========================================================= */

let favoritesList = [];
try {
    const storedFavorites = localStorage.getItem("dld-fav");
    const parsedFavorites = storedFavorites
        ? JSON.parse(storedFavorites)
        : [];
    favoritesList = Array.isArray(parsedFavorites)
        ? parsedFavorites
        : [];
} catch {
    favoritesList = [];
}

let currentTool = null;


/* =========================================================
   HELPERS
========================================================= */

const $ = selector =>
    document.querySelector(selector);

const $$ = selector =>
    [...document.querySelectorAll(selector)];


function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


/* =========================================================
   TOAST
========================================================= */

function toast(title, message = "") {

    const box = $("#toast");

    if (!box) return;

    box.innerHTML =
        `<b>${escapeHTML(title)}</b>` +
        (
            message
                ? `<span>${escapeHTML(message)}</span>`
                : ""
        );

    box.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer =
        setTimeout(
            () => box.classList.remove("show"),
            2800
        );
}


/* =========================================================
   PAGE NAVIGATION
========================================================= */

const PAGES = [
    "home",
    "tools",
    "categories",
    "about",
    "favorites",
    "workspace"
];


function showPage(id) {

    if (!PAGES.includes(id)) {
        id = "home";
    }

    $$("main .page").forEach(page => {

        page.classList.toggle(
            "active",
            page.id === id
        );

    });

    $$("nav a").forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
        );

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================================
   TOOL CARD
========================================================= */

function toolCard(tool) {

    const starred =
        favoritesList.includes(tool.id);

    return `
        <article
            class="tool"
            data-tool="${tool.id}"
        >

            <button
                class="star ${starred ? "on" : ""}"
                data-star="${tool.id}"
                title="Favorite"
            >
                <i class="
                    fa-${starred ? "solid" : "regular"}
                    fa-star
                "></i>
            </button>

            <div class="tool-icon">
                <i class="
                    fa-solid
                    ${tool.icon}
                "></i>
            </div>

            <h4>
                ${escapeHTML(tool.name)}
            </h4>

            <span class="arrow">→</span>

        </article>
    `;
}


/* =========================================================
   RENDER TOOLS
========================================================= */

function renderTools(
    filter = "all",
    query = ""
) {

    const grid = $("#toolsGrid");

    if (!grid) return;

    const q =
        query.trim().toLowerCase();

    const list =
        TOOLS.filter(tool => {

            const categoryMatch =
                filter === "all" ||
                tool.cat === filter;

            const searchMatch =
                !q ||
                `${tool.name} ${tool.desc}`
                    .toLowerCase()
                    .includes(q);

            return categoryMatch && searchMatch;
        });

    grid.innerHTML =
        list.length
            ? list.map(toolCard).join("")
            : `
                <div class="panel">
                    No tools found.
                </div>
            `;

    bindToolCards(grid);
}


/* =========================================================
   POPULAR
========================================================= */

function renderPopular() {

    const popular = $("#popular");

    if (!popular) return;

    popular.innerHTML =
        TOOLS.slice(0, 6)
            .map(toolCard)
            .join("");

    bindToolCards(popular);
}


/* =========================================================
   FAVORITES
========================================================= */

function renderFavorites() {

    const container =
        $("#favoritesGrid");

    if (!container) return;

    const list =
        TOOLS.filter(
            tool =>
                favoritesList.includes(tool.id)
        );

    container.innerHTML =
        list.length
            ? list.map(toolCard).join("")
            : `
                <div class="panel">
                    No favorites yet.
                    Star a tool to add it here.
                </div>
            `;

    bindToolCards(container);
}


/* =========================================================
   TOOL CARD EVENTS
========================================================= */

function bindToolCards(root) {

    if (!root) return;

    root
        .querySelectorAll("[data-tool]")
        .forEach(card => {

            card.onclick = event => {

                if (
                    event.target.closest("[data-star]")
                ) {
                    return;
                }

                openTool(card.dataset.tool);
            };
        });

    root
        .querySelectorAll("[data-star]")
        .forEach(star => {

            star.onclick = event => {

                event.stopPropagation();

                const id =
                    star.dataset.star;

                if (
                    favoritesList.includes(id)
                ) {

                    favoritesList =
                        favoritesList.filter(
                            x => x !== id
                        );

                    toast(
                        "Removed",
                        "Tool removed from favorites."
                    );

                } else {

                    favoritesList.push(id);

                    toast(
                        "Added",
                        "Tool added to favorites."
                    );
                }

                localStorage.setItem(
                    "dld-fav",
                    JSON.stringify(favoritesList)
                );

                renderTools(
                    $(".filter.active")
                        ?.dataset.filter || "all",
                    $("#search")
                        ?.value || ""
                );

                renderPopular();
                renderFavorites();
            };
        });
}


/* =========================================================
   OPEN TOOL
========================================================= */

function openTool(id) {

    currentTool =
        TOOLS.find(
            tool =>
                tool.id === id
        );

    if (!currentTool) {

        toast(
            "Error",
            "Tool not found."
        );

        return;
    }

    const icon = $("#wsIcon");
    const name = $("#wsName");
    const category = $("#wsCat");
    const description = $("#wsDesc");

    if (icon) {

        icon.innerHTML =
            `<i class="fa-solid ${currentTool.icon}"></i>`;
    }

    if (name) {
        name.textContent =
            currentTool.name;
    }

    if (category) {

        category.textContent =
            currentTool.cat === "number"
                ? "NUMBER SYSTEMS"
                : "DIGITAL LOGIC";
    }

    if (description) {
        description.textContent =
            currentTool.desc;
    }

    buildToolWorkspace();

    location.hash = "workspace";
}


/* =========================================================
   WORKSPACE BUILDER
========================================================= */

function buildToolWorkspace() {

    const panel = $("#inputPanel");

    if (!panel || !currentTool) {
        return;
    }

    let html = "";


    /* ================= CONVERTERS ================= */

    if (
        currentTool.type === "converter"
    ) {

        html = `

            <div class="panel-head">
                Enter Input
                <span>
                    ${escapeHTML(currentTool.name)}
                </span>
            </div>

            <label class="label">
                Value
            </label>

            <input
                id="input"
                class="field"
                autocomplete="off"
                spellcheck="false"
                placeholder="${converterPlaceholder(
                    currentTool.id
                )}"
            >

            <button
                class="calc"
                id="calc"
            >
                Calculate
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>
        `;
    }


    /* ================= BOOLEAN ================= */

    else if (
        currentTool.type === "boolean"
    ) {

        html = `

            <div class="panel-head">
                Boolean Expression
            </div>

            <label class="label">
                Expression
            </label>

            <input
                id="input"
                class="field"
                autocomplete="off"
                placeholder="Example: A + AB'"
            >

            <small style="
                display:block;
                margin-top:8px;
                opacity:.65;
                line-height:1.6;
            ">
                Examples:
                A + AB',
                A'B + AC,
                (A+B)(A'+C)
            </small>

            <button
                class="calc"
                id="calc"
            >
                Simplify
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>
        `;
    }


    /* ================= K-MAP ================= */

    else if (
        currentTool.type === "kmap"
    ) {

        html = `

            <div class="panel-head">
                K-Map Solver
                <span>2–5 VARIABLES</span>
            </div>

            <label class="label">
                Input Type
            </label>

            <select
                id="kmapInputType"
                class="field"
            >
                <option value="expression">
                    Boolean Expression
                </option>

                <option value="minterms">
                    Minterms
                </option>

                <option value="maxterms">
                    Maxterms
                </option>
            </select>

            <label class="label">
                Variables
            </label>

            <select id="vars" class="field">

                <option value="2">2</option>

                <option value="3">3</option>

                <option value="4" selected>4</option>

                <option value="5">5</option>

            </select>

            <div
                id="kmapExpressionBox"
                style="margin-top:10px"
            >

                <label class="label">
                    Boolean Function
                </label>

                <input
                    id="kmapExpression"
                    class="field"
                    autocomplete="off"
                    placeholder="F=(A+B'C)(A'+C'D)+AB"
                >

                <small style="
                    display:block;
                    margin-top:7px;
                    opacity:.65;
                    line-height:1.5;
                ">
                    Example:
                    F=(A+B'C)(A'+C'D)+AB
                </small>

            </div>

            <div
                id="kmapTermBox"
                style="display:none"
            >

                <label class="label">
                    Minterms
                </label>

                <input
                    id="mins"
                    class="field"
                    placeholder="0,1,2,5,7"
                >

                <label class="label">
                    Maxterms
                </label>

                <input
                    id="maxs"
                    class="field"
                    placeholder="3,4,6,8"
                >

            </div>

            <label class="label">
                Don't-care terms
            </label>

            <input
                id="dc"
                class="field"
                placeholder="Example: 3,6"
            >

            <button
                class="calc"
                id="calc"
            >
                Analyze & Solve K-Map
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>
        `;
    }


    /* ================= TRUTH TABLE ================= */

    else if (
        currentTool.type === "truth"
    ) {

        html = `

            <div class="panel-head">
                Truth Table Generator
            </div>

            <label class="label">
                Boolean Expression
            </label>

            <input
                id="input"
                class="field"
                autocomplete="off"
                placeholder="Example: (A+B'C)(A'+C)"
            >

            <small style="
                display:block;
                margin-top:7px;
                opacity:.65;
                line-height:1.5;
            ">
                Supports A–E, +, ', parentheses,
                AND, OR and implicit AND.
            </small>

            <button
                class="calc"
                id="calc"
            >
                Generate Table
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>
        `;
    }


    /* ================= SOP POS ================= */

    else if (
        currentTool.type === "soppos"
    ) {

        html = `

            <div class="panel-head">
                SOP / POS Converter
            </div>

            <label class="label">
                Variables
            </label>

            <select id="vars" class="field">

                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4" selected>4</option>
                <option value="5">5</option>

            </select>

            <label class="label">
                Minterms
            </label>

            <input
                id="mins"
                class="field"
                placeholder="1,3,5,7"
            >

            <label class="label">
                Maxterms
            </label>

            <input
                id="maxs"
                class="field"
                placeholder="0,2,4,6"
            >

            <button
                class="calc"
                id="calc"
            >
                Generate
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>
        `;
    }


    /* ================= GATES ================= */

    else if (
        currentTool.type === "gates"
    ) {

        html = `

            <div class="panel-head">
                Logic Gate Simulator
            </div>

            <label class="label">
                Select Gate
            </label>

            <select id="gate" class="field">

                <option value="AND">AND</option>
                <option value="OR">OR</option>
                <option value="NOT">NOT</option>
                <option value="NAND">NAND</option>
                <option value="NOR">NOR</option>
                <option value="XOR">XOR</option>
                <option value="XNOR">XNOR</option>

            </select>

            <label class="label">
                Number of Inputs
            </label>

            <select id="gateInputs" class="field">

                <option value="1">1 Input</option>
                <option value="2" selected>2 Inputs</option>
                <option value="3">3 Inputs</option>
                <option value="4">4 Inputs</option>
                <option value="5">5 Inputs</option>

            </select>

            <button
                class="calc"
                id="calc"
            >
                Generate Truth Table
            </button>

            <small style="
                display:block;
                margin-top:8px;
                opacity:.65;
                line-height:1.5;
            ">
                The table is generated only after
                clicking the button.
            </small>
        `;
    }


    /* ================= DECODER ================= */

    else if (
        currentTool.type === "decoder"
    ) {

        html = `

            <div class="panel-head">
                Decoder
            </div>

            <label class="label">
                Input Bits
            </label>

            <select
                id="decoderBits"
                class="field"
            >

                <option value="1">1</option>
                <option value="2" selected>2</option>
                <option value="3">3</option>
                <option value="4">4</option>

            </select>

            <button
                class="calc"
                id="calc"
            >
                Generate
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>
        `;
    }


    /* ================= ENCODER ================= */

    else if (
        currentTool.type === "encoder"
    ) {

        html = `

            <div class="panel-head">
                Encoder
            </div>

            <label class="label">
                Encoder Type
            </label>

            <select
                id="encoderBits"
                class="field"
            >

                <option value="2">
                    4-to-2 Encoder
                </option>

                <option value="3" selected>
                    8-to-3 Encoder
                </option>

                <option value="4">
                    16-to-4 Encoder
                </option>

            </select>

            <button
                class="calc"
                id="calc"
            >
                Generate
            </button>

            <button
                class="reset"
                id="reset"
            >
                Reset
            </button>

            <small style="
                display:block;
                margin-top:8px;
                opacity:.65;
                line-height:1.5;
            ">
                A basic encoder assumes that only one
                input is HIGH at a time.
            </small>
        `;
    }


    panel.innerHTML = html;


    $("#calc")?.addEventListener(
        "click",
        calculate
    );

    $("#reset")?.addEventListener(
        "click",
        resetTool
    );

    $("#kmapInputType")
        ?.addEventListener(
            "change",
            updateKMapInputMode
        );

    updateKMapInputMode();
}


/* =========================================================
   K-MAP INPUT MODE
========================================================= */

function updateKMapInputMode() {

    const type =
        $("#kmapInputType")?.value;

    const expressionBox =
        $("#kmapExpressionBox");

    const termBox =
        $("#kmapTermBox");

    if (!expressionBox || !termBox) {
        return;
    }

    if (type === "expression") {

        expressionBox.style.display = "block";
        termBox.style.display = "none";

    } else {

        expressionBox.style.display = "none";
        termBox.style.display = "block";
    }
}


/* =========================================================
   CONVERTER PLACEHOLDERS
========================================================= */

function converterPlaceholder(id) {

    const map = {

        "dec-bin": "Example: 25",
        "bin-dec": "Example: 11001",
        "dec-oct": "Example: 25",
        "oct-dec": "Example: 31",
        "dec-hex": "Example: 255",
        "hex-dec": "Example: FF",
        "bin-hex": "Example: 11111111",
        "hex-bin": "Example: FF",
        "bin-oct": "Example: 11001",
        "oct-bin": "Example: 31",
        "ones": "Example: 101101",
        "twos": "Example: 101101",
        "add": "Example: 1011 + 0101",
        "sub": "Example: 1011 - 0011",
        "gray": "Example: 1011",
        "bcd": "Example: 59"
    };

    return map[id] || "Enter value";
}


/* =========================================================
   RESET
========================================================= */

function resetTool() {

    [
        "#input",
        "#kmapExpression",
        "#mins",
        "#maxs",
        "#dc"
    ].forEach(selector => {

        const element = $(selector);

        if (element) {
            element.value = "";
        }
    });

    [
        "#gate",
        "#gateInputs",
        "#decoderBits",
        "#encoderBits",
        "#vars"
    ].forEach(selector => {
        const element = $(selector);
        if (element) element.selectedIndex = 0;
    });

    updateKMapInputMode();

    const result = $("#result");

    if (result) {

        result.innerHTML =
            "Enter a value and calculate.";
    }

    const steps = $("#steps");

    if (steps) {
        steps.innerHTML = "";
    }
}


/* =========================================================
   MAIN CALCULATE
========================================================= */

function calculate() {

    if (!currentTool) {
        return;
    }

    try {

        let result = "";
        let steps = "";


        /* =================================================
           CONVERTER
        ================================================= */

        if (
            currentTool.type === "converter"
        ) {

            const value =
                $("#input")?.value.trim();

            if (!value) {
                throw new Error(
                    "Please enter a value."
                );
            }

            result =
                convertValue(
                    currentTool.id,
                    value
                );

            steps =
                conversionSteps(
                    currentTool.id,
                    value,
                    result
                );
        }


        /* =================================================
           BOOLEAN
        ================================================= */

        else if (
            currentTool.type === "boolean"
        ) {

            const value =
                $("#input")?.value.trim();

            if (!value) {

                throw new Error(
                    "Enter a Boolean expression."
                );
            }

            const variables =
                detectVariables(value);

            if (!variables.length) {

                throw new Error(
                    "No Boolean variables found."
                );
            }

            if (variables.length > 5) {

                throw new Error(
                    "Maximum 5 variables are supported."
                );
            }

            const data =
                expressionToMinterms(
                    value,
                    variables.length
                );

            const simplified =
                minimizeBoolean(
                    data.minterms,
                    [],
                    variables.length,
                    false
                );

            result = `

                <div class="answer-box">

                    <div>
                        <strong>
                            Original Expression
                        </strong>

                        <div>
                            ${escapeHTML(value)}
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Variables
                        </strong>

                        <div>
                            ${variables.join(", ")}
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Minterms
                        </strong>

                        <div>
                            ${
                                data.minterms.length
                                    ? data.minterms.join(", ")
                                    : "None"
                            }
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Simplified Expression
                        </strong>

                        <div>
                            ${escapeHTML(simplified)}
                        </div>
                    </div>

                </div>
            `;

            steps = `

                <div>
                    <b>Step 1 — Detect variables:</b>
                    ${variables.join(", ")}
                </div>

                <div>
                    <b>Step 2 — Evaluate the expression:</b>
                    Every possible input combination
                    is checked.
                </div>

                <div>
                    <b>Step 3 — Select minterms:</b>
                    ${
                        data.minterms.length
                            ? data.minterms.join(", ")
                            : "No 1-output rows"
                    }
                </div>

                <div>
                    <b>Step 4 — Simplify:</b>
                    The minterms are minimized using
                    Boolean grouping.
                </div>

                <div>
                    <b>Final Answer:</b>
                    ${escapeHTML(simplified)}
                </div>
            `;
        }


        /* =================================================
           K-MAP
        ================================================= */

        else if (
            currentTool.type === "kmap"
        ) {

            const n =
                Number($("#vars").value);

            const inputType =
                $("#kmapInputType").value;

            const dontCare =
                parseList(
                    $("#dc")?.value || ""
                );

            const limit = 2 ** n;

            validateTerms(
                dontCare,
                limit
            );

            let minterms = [];
            let maxterms = [];
            let expression = "";


            if (
                inputType === "expression"
            ) {

                expression =
                    $("#kmapExpression")
                        ?.value.trim();

                if (!expression) {

                    throw new Error(
                        "Enter a Boolean expression."
                    );
                }

                const data =
                    expressionToMinterms(
                        expression,
                        n
                    );

                minterms =
                    data.minterms;

                maxterms =
                    data.maxterms;

            } else if (
                inputType === "minterms"
            ) {

                minterms =
                    parseList(
                        $("#mins")?.value || ""
                    );

                validateTerms(
                    minterms,
                    limit
                );

                maxterms =
                    Array.from(
                        { length: limit },
                        (_, i) => i
                    ).filter(
                        i =>
                            !minterms.includes(i) &&
                            !dontCare.includes(i)
                    );

            } else {

                maxterms =
                    parseList(
                        $("#maxs")?.value || ""
                    );

                validateTerms(
                    maxterms,
                    limit
                );

                minterms =
                    Array.from(
                        { length: limit },
                        (_, i) => i
                    ).filter(
                        i =>
                            !maxterms.includes(i) &&
                            !dontCare.includes(i)
                    );
            }


            if (
                minterms.some(
                    x => maxterms.includes(x)
                )
            ) {

                throw new Error(
                    "A term cannot be both minterm and maxterm."
                );
            }

            if (
                minterms.some(
                    x => dontCare.includes(x)
                )
            ) {

                throw new Error(
                    "A minterm cannot also be a don't-care."
                );
            }

            if (
                maxterms.some(
                    x => dontCare.includes(x)
                )
            ) {

                throw new Error(
                    "A maxterm cannot also be a don't-care."
                );
            }


            const sop =
                minimizeBoolean(
                    minterms,
                    dontCare,
                    n,
                    false
                );

            const pos =
                minimizeBoolean(
                    maxterms,
                    dontCare,
                    n,
                    true
                );


            const sopGroups =
                analyzeKMapGroups(
                    minterms,
                    dontCare,
                    n,
                    false
                );

            const posGroups =
                analyzeKMapGroups(
                    maxterms,
                    dontCare,
                    n,
                    true
                );


            const mapHTML =
                buildVisualKMap(
                    n,
                    minterms,
                    maxterms,
                    dontCare,
                    sopGroups,
                    posGroups
                );


            result = `

                <div class="kmap-result">

                    <div>
                        <strong>
                            Input
                        </strong>

                        <div>
                            ${
                                expression
                                    ? escapeHTML(expression)
                                    : "Minterm / Maxterm input"
                            }
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Minterms
                        </strong>

                        <div>
                            ${
                                minterms.length
                                    ? minterms.join(", ")
                                    : "None"
                            }
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Maxterms
                        </strong>

                        <div>
                            ${
                                maxterms.length
                                    ? maxterms.join(", ")
                                    : "None"
                            }
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Don't-Care
                        </strong>

                        <div>
                            ${
                                dontCare.length
                                    ? dontCare.join(", ")
                                    : "None"
                            }
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Simplified SOP
                        </strong>

                        <div>
                            ${escapeHTML(sop)}
                        </div>
                    </div>

                    <br>

                    <div>
                        <strong>
                            Simplified POS
                        </strong>

                        <div>
                            ${escapeHTML(pos)}
                        </div>
                    </div>

                    <hr>

                    <h3>
                        K-Map
                    </h3>

                    ${mapHTML}

                </div>
            `;


            steps = `

                <div>
                    <b>Step 1:</b>
                    This is a ${n}-variable K-Map.
                </div>

                <div>
                    <b>Step 2:</b>
                    Place 1s at:
                    ${
                        minterms.length
                            ? minterms.join(", ")
                            : "None"
                    }
                </div>

                <div>
                    <b>Step 3:</b>
                    Place 0s at:
                    ${
                        maxterms.length
                            ? maxterms.join(", ")
                            : "None"
                    }
                </div>

                <div>
                    <b>Step 4:</b>
                    Don't-care cells:
                    ${
                        dontCare.length
                            ? dontCare.join(", ")
                            : "None"
                    }
                </div>

                <div>
                    <b>Step 5:</b>
                    Adjacent cells are grouped
                    in powers of 2:
                    1, 2, 4, 8, 16...
                </div>

                <h3>
                    SOP Group Analysis
                </h3>

                ${renderGroupAnalysis(sopGroups)}

                <h3>
                    POS Group Analysis
                </h3>

                ${renderGroupAnalysis(posGroups)}

                <div>
                    <b>Final SOP:</b>
                    ${escapeHTML(sop)}
                </div>

                <div>
                    <b>Final POS:</b>
                    ${escapeHTML(pos)}
                </div>
            `;
        }


        /* =================================================
           TRUTH TABLE
        ================================================= */

        else if (
            currentTool.type === "truth"
        ) {

            const expression =
                $("#input")?.value.trim();

            if (!expression) {

                throw new Error(
                    "Enter a Boolean expression."
                );
            }

            const table =
                generateExpressionTruthTable(
                    expression
                );

            result = table.html;

            steps = `

                <div>
                    <b>Expression:</b>
                    ${escapeHTML(expression)}
                </div>

                <div>
                    <b>Variables:</b>
                    ${table.variables.join(", ")}
                </div>

                <div>
                    <b>Total rows:</b>
                    ${2 ** table.variables.length}
                </div>

                <div>
                    <b>Explanation:</b>
                    A truth table lists every possible
                    combination of input values and
                    evaluates the Boolean expression.
                </div>
            `;
        }


        /* =================================================
           SOP / POS
        ================================================= */

        else if (
            currentTool.type === "soppos"
        ) {

            const n =
                Number($("#vars").value);

            const mins =
                parseList($("#mins").value);

            const maxs =
                parseList($("#maxs").value);

            const limit = 2 ** n;

            validateTerms(mins, limit);
            validateTerms(maxs, limit);

            if (!mins.length && !maxs.length) {

                throw new Error(
                    "Enter minterms or maxterms."
                );
            }

            const variables =
                "ABCDE".slice(0, n);

            let sop;
            let pos;


            if (mins.length) {

                sop =
                    canonicalSOP(
                        mins,
                        variables
                    );

            } else {

                const generated =
                    Array.from(
                        { length: limit },
                        (_, i) => i
                    ).filter(
                        i => !maxs.includes(i)
                    );

                sop =
                    canonicalSOP(
                        generated,
                        variables
                    );
            }


            if (maxs.length) {

                pos =
                    canonicalPOS(
                        maxs,
                        variables
                    );

            } else {

                const generated =
                    Array.from(
                        { length: limit },
                        (_, i) => i
                    ).filter(
                        i => !mins.includes(i)
                    );

                pos =
                    canonicalPOS(
                        generated,
                        variables
                    );
            }


            result = `

                <div>
                    <b>Canonical SOP:</b>
                    <div>
                        ${escapeHTML(sop)}
                    </div>
                </div>

                <br>

                <div>
                    <b>Canonical POS:</b>
                    <div>
                        ${escapeHTML(pos)}
                    </div>
                </div>
            `;


            steps = `

                <div>
                    <b>SOP:</b>
                    Each minterm represents a row
                    where F = 1.
                </div>

                <div>
                    <b>POS:</b>
                    Each maxterm represents a row
                    where F = 0.
                </div>

                <div>
                    Variables used:
                    ${variables}
                </div>
            `;
        }


        /* =================================================
           LOGIC GATES
        ================================================= */

        else if (
            currentTool.type === "gates"
        ) {

            const gate =
                $("#gate").value;

            const count =
                Number(
                    $("#gateInputs").value
                );

            const table =
                generateGateTruthTable(
                    gate,
                    count
                );

            result = table.html;

            steps = `

                <div>
                    <b>Gate:</b>
                    ${escapeHTML(gate)}
                </div>

                <div>
                    <b>Inputs:</b>
                    ${count}
                </div>

                <div>
                    <b>Combinations:</b>
                    ${2 ** count}
                </div>

                <div>
                    <b>How it works:</b>
                    ${gateExplanation(gate)}
                </div>
            `;
        }


        /* =================================================
           DECODER
        ================================================= */

        else if (
            currentTool.type === "decoder"
        ) {

            const bits =
                Number(
                    $("#decoderBits").value
                );

            result =
                generateDecoder(bits);

            steps = `

                <div>
                    <b>Input bits:</b>
                    ${bits}
                </div>

                <div>
                    <b>Output lines:</b>
                    ${2 ** bits}
                </div>

                <div>
                    <b>Working:</b>
                    A decoder converts an n-bit binary
                    input into one active output among
                    ${2 ** bits} possible outputs.
                </div>

                <div>
                    For each input combination,
                    exactly one output line becomes 1.
                </div>
            `;
        }


        /* =================================================
           ENCODER
        ================================================= */

        else if (
            currentTool.type === "encoder"
        ) {

            const bits =
                Number(
                    $("#encoderBits").value
                );

            result =
                generateEncoder(bits);

            steps = `

                <div>
                    <b>Encoder:</b>
                    ${2 ** bits}-to-${bits}
                </div>

                <div>
                    <b>Inputs:</b>
                    ${2 ** bits}
                </div>

                <div>
                    <b>Outputs:</b>
                    ${bits}
                </div>

                <div>
                    <b>Working:</b>
                    An encoder converts one active input
                    into its corresponding binary code.
                </div>

                <div>
                    Example:
                    If input D5 is active in an
                    8-to-3 encoder, the output is 101.
                </div>
            `;
        }


        /* =================================================
           DISPLAY
        ================================================= */

        if ($("#result")) {
            $("#result").innerHTML = result;
        }

        if ($("#steps")) {
            $("#steps").innerHTML = steps;
        }

        toast(
            "Success",
            "Result generated."
        );

    } catch (error) {

        if ($("#result")) {

            $("#result").innerHTML = `
                <div>
                    <strong>
                        Invalid input
                    </strong>
                </div>
            `;
        }

        if ($("#steps")) {

            $("#steps").innerHTML = `
                <div>
                    ${escapeHTML(error.message)}
                </div>
            `;
        }

        toast(
            "Invalid input",
            error.message
        );
    }
}


/* =========================================================
   NUMBER CONVERSIONS
========================================================= */

function convertValue(id, value) {

    const binary = () => {

        if (!/^[01]+$/.test(value)) {

            throw new Error(
                "Binary input may contain only 0 and 1."
            );
        }

        return parseInt(value, 2);
    };


    const decimal = () => {

        if (!/^\d+$/.test(value)) {

            throw new Error(
                "Enter a valid decimal number."
            );
        }

        return Number(value);
    };


    const octal = () => {

        if (!/^[0-7]+$/.test(value)) {

            throw new Error(
                "Octal input may contain only 0–7."
            );
        }

        return parseInt(value, 8);
    };


    const hexadecimal = () => {

        if (!/^[0-9a-f]+$/i.test(value)) {

            throw new Error(
                "Enter a valid hexadecimal value."
            );
        }

        return parseInt(value, 16);
    };


    switch (id) {

        case "dec-bin":
            return decimal().toString(2);

        case "bin-dec":
            return binary();

        case "dec-oct":
            return decimal().toString(8);

        case "oct-dec":
            return octal();

        case "dec-hex":
            return decimal()
                .toString(16)
                .toUpperCase();

        case "hex-dec":
            return hexadecimal();

        case "bin-hex":
            return binary()
                .toString(16)
                .toUpperCase();

        case "hex-bin":
            return hexadecimal()
                .toString(2)
                .padStart(
                    value.length * 4,
                    "0"
                );

        case "bin-oct":
            return binary()
                .toString(8);

        case "oct-bin":
            return octal()
                .toString(2)
                .padStart(
                    value.length * 3,
                    "0"
                );

        case "ones":

            if (!/^[01]+$/.test(value)) {

                throw new Error(
                    "Enter a binary number."
                );
            }

            return value.replace(
                /[01]/g,
                bit =>
                    bit === "0"
                        ? "1"
                        : "0"
            );

        case "twos":

            if (!/^[01]+$/.test(value)) {

                throw new Error(
                    "Enter a binary number."
                );
            }

            return twosComplement(value);

        case "add":
            return binaryOperation(value, "+");

        case "sub":
            return binaryOperation(value, "-");

        case "gray":

            if (!/^[01]+$/.test(value)) {

                throw new Error(
                    "Enter a binary number."
                );
            }

            return binaryToGray(value);

        case "bcd":

            if (!/^\d+$/.test(value)) {

                throw new Error(
                    "Enter decimal digits."
                );
            }

            return value
                .split("")
                .map(
                    digit =>
                        Number(digit)
                            .toString(2)
                            .padStart(4, "0")
                )
                .join(" ");

        default:

            throw new Error(
                "Unknown conversion."
            );
    }
}


/* =========================================================
   CONVERSION STEPS
========================================================= */

function conversionSteps(
    id,
    input,
    output
) {

    let explanation = "";

    let detailed = "";


    switch (id) {

        case "dec-bin": {

            let n = Number(input);
            const rows = [];

            if (n === 0) {

                rows.push("0 ÷ 2 = 0 remainder 0");

            } else {

                while (n > 0) {

                    const q =
                        Math.floor(n / 2);

                    const r =
                        n % 2;

                    rows.push(
                        `${n} ÷ 2 = ${q} remainder ${r}`
                    );

                    n = q;
                }
            }

            explanation =
                "Repeatedly divide the decimal number by 2. Read the remainders from bottom to top.";

            detailed =
                rows.reverse().join("<br>");

            break;
        }


        case "bin-dec": {

            const bits = input;

            const terms =
                bits
                    .split("")
                    .map(
                        (bit, index) => {

                            const power =
                                bits.length -
                                index -
                                1;

                            return `${bit} × 2^${power}`;
                        }
                    );

            explanation =
                "Multiply every binary digit by its corresponding power of 2 and add the results.";

            detailed =
                terms.join(" + ");

            break;
        }


        case "dec-oct":

            explanation =
                "Repeatedly divide the decimal number by 8 and read the remainders from bottom to top.";

            detailed =
                `${input}₁₀ → ${output}₈`;

            break;


        case "oct-dec":

            explanation =
                "Multiply each octal digit by the corresponding power of 8.";

            detailed =
                `${input}₈ → ${output}₁₀`;

            break;


        case "dec-hex":

            explanation =
                "Repeatedly divide the decimal number by 16 and convert remainders 10–15 to A–F.";

            detailed =
                `${input}₁₀ → ${output}₁₆`;

            break;


        case "hex-dec":

            explanation =
                "Multiply each hexadecimal digit by its corresponding power of 16.";

            detailed =
                `${input}₁₆ → ${output}₁₀`;

            break;


        case "bin-hex":

            explanation =
                "Group binary digits into groups of four from the right and convert each group into one hexadecimal digit.";

            detailed =
                `${input} → groups of 4 → ${output}`;

            break;


        case "hex-bin":

            explanation =
                "Replace every hexadecimal digit with its equivalent 4-bit binary representation.";

            detailed =
                `${input} → ${output}`;

            break;


        case "bin-oct":

            explanation =
                "Group binary digits into groups of three from the right.";

            detailed =
                `${input} → groups of 3 → ${output}`;

            break;


        case "oct-bin":

            explanation =
                "Replace each octal digit with its corresponding 3-bit binary representation.";

            detailed =
                `${input} → ${output}`;

            break;


        case "ones":

            explanation =
                "1's complement is obtained by changing every 0 to 1 and every 1 to 0.";

            detailed =
                `${input} → invert every bit → ${output}`;

            break;


        case "twos":

            explanation =
                "2's complement is obtained by taking the 1's complement and adding 1.";

            detailed =
                `1's complement → add 1 → ${output}`;

            break;


        case "add":

            explanation =
                "Binary addition is performed from right to left. Whenever the sum reaches 2 or 3, a carry is generated.";

            detailed =
                `${input} = ${output}`;

            break;


        case "sub":

            explanation =
                "Binary subtraction is performed from right to left using borrowing whenever required.";

            detailed =
                `${input} = ${output}`;

            break;


        case "gray":

            explanation =
                "The first Gray bit equals the first binary bit. Every following Gray bit is XOR of two adjacent binary bits.";

            detailed =
                `${input} → ${output}`;

            break;


        case "bcd":

            explanation =
                "Each decimal digit is converted independently into a 4-bit binary code.";

            detailed =
                `${input} → ${output}`;

            break;
    }


    return `

        <div class="explanation">

            <div>
                <b>Input:</b>
                ${escapeHTML(input)}
            </div>

            <div>
                <b>Method:</b>
                ${explanation}
            </div>

            <div>
                <b>Working:</b>
                ${detailed}
            </div>

            <div>
                <b>Result:</b>
                ${escapeHTML(output)}
            </div>

        </div>
    `;
}


/* =========================================================
   BINARY HELPERS
========================================================= */

function twosComplement(value) {

    const ones =
        value.replace(
            /[01]/g,
            bit =>
                bit === "0"
                    ? "1"
                    : "0"
        );

    return addBinary(
        ones,
        "1"
    ).slice(-value.length);
}


function addBinary(a, b) {

    let i = a.length - 1;
    let j = b.length - 1;

    let carry = 0;
    let result = "";

    while (
        i >= 0 ||
        j >= 0 ||
        carry
    ) {

        const x =
            i >= 0
                ? Number(a[i--])
                : 0;

        const y =
            j >= 0
                ? Number(b[j--])
                : 0;

        const sum =
            x + y + carry;

        result =
            (sum % 2) + result;

        carry =
            Math.floor(sum / 2);
    }

    return result;
}


function binaryToGray(value) {

    let result = value[0];

    for (
        let i = 1;
        i < value.length;
        i++
    ) {

        result +=
            Number(value[i - 1]) ^
            Number(value[i]);
    }

    return result;
}


function binaryOperation(
    value,
    operator
) {

    const parts =
        value
            .split(operator)
            .map(x => x.trim());

    if (parts.length !== 2) {

        throw new Error(
            `Use format: binary ${operator} binary`
        );
    }

    if (
        !/^[01]+$/.test(parts[0]) ||
        !/^[01]+$/.test(parts[1])
    ) {

        throw new Error(
            "Use only binary digits."
        );
    }

    const a =
        parseInt(parts[0], 2);

    const b =
        parseInt(parts[1], 2);

    const result =
        operator === "+"
            ? a + b
            : a - b;

    if (result < 0) {

        return (
            "-" +
            Math.abs(result).toString(2)
        );
    }

    return result.toString(2);
}


/* =========================================================
   LIST PARSER
========================================================= */

function parseList(value) {

    if (!value || !value.trim()) {
        return [];
    }

    const numbers =
        value
            .split(/[,\s]+/)
            .filter(Boolean)
            .map(Number);

    if (
        numbers.some(Number.isNaN)
    ) {

        throw new Error(
            "Use comma-separated numbers only."
        );
    }

    return [
        ...new Set(numbers)
    ].sort(
        (a, b) => a - b
    );
}


function validateTerms(terms, limit) {

    terms.forEach(term => {

        if (
            !Number.isInteger(term) ||
            term < 0 ||
            term >= limit
        ) {

            throw new Error(
                `Terms must be between 0 and ${limit - 1}.`
            );
        }
    });
}


/* =========================================================
   BOOLEAN NORMALIZATION
========================================================= */

function cleanBooleanExpression(expression) {

    let e =
        expression
            .toUpperCase()
            .trim();

    e =
        e.replace(
            /^F\s*=\s*/,
            ""
        );

    e =
        e.replace(
            /AND/g,
            "*"
        );

    e =
        e.replace(
            /OR/g,
            "+"
        );

    e =
        e.replace(
            /·/g,
            "*"
        );

    e =
        e.replace(
            /∧/g,
            "*"
        );

    e =
        e.replace(
            /∨/g,
            "+"
        );

    e =
        e.replace(
            /~/g,
            "!"
        );

    e =
        e.replace(
            /\s+/g,
            ""
        );

    /*
     * Convert !X into X'
     */

    e =
        e.replace(
            /!([A-E])/g,
            "$1'"
        );

    /*
     * Insert explicit AND for:
     * AB
     * A(B+C)
     * (A+B)C
     * (A+B)(C+D)
     */

    e =
        e.replace(
            /([A-E0-1'])\(/g,
            "$1*("
        );

    e =
        e.replace(
            /\)([A-E0-1])/g,
            ")*$1"
        );

    e =
        e.replace(
            /\)\(/g,
            ")*("
        );

    e =
        e.replace(
            /([A-E])(?=[A-E])/g,
            "$1*"
        );

    e =
        e.replace(
            /([A-E]')(?=[A-E])/g,
            "$1*"
        );

    return e;
}


/* =========================================================
   VARIABLE DETECTION
========================================================= */

function detectVariables(expression) {

    return [
        ...new Set(
            (
                expression
                    .toUpperCase()
                    .match(/[A-E]/g) || []
            )
        )
    ];
}


/* =========================================================
   BOOLEAN EVALUATOR
========================================================= */

function evaluateBooleanExpression(
    expression,
    values
) {

    let e =
        cleanBooleanExpression(
            expression
        );

    Object.entries(values)
        .forEach(
            ([variable, value]) => {

                e =
                    e.replace(
                        new RegExp(
                            variable,
                            "g"
                        ),
                        value ? "1" : "0"
                    );
            }
        );

    /*
     * Replace complements.
     */

    let previous = "";

    while (previous !== e) {

        previous = e;

        e =
            e.replace(
                /\(([01])\)'/g,
                (_, value) =>
                    value === "1"
                        ? "0"
                        : "1"
            );

        e =
            e.replace(
                /([01])'/g,
                (_, value) =>
                    value === "1"
                        ? "0"
                        : "1"
            );
    }

    /*
     * NOT.
     */

    e =
        e.replace(
            /!([01])/g,
            (_, value) =>
                value === "1"
                    ? "0"
                    : "1"
        );

    /*
     * Evaluate parenthesized expressions.
     */

    let safety = 0;

    while (
        /\([01+*!]+\)/.test(e) &&
        safety < 100
    ) {

        safety++;

        e =
            e.replace(
                /\(([01+*!]+)\)/g,
                (_, inner) =>
                    evaluateBinaryExpression(inner)
            );
    }

    /*
     * Explicit AND.
     */

    e =
        e.replace(
            /([01])(?=[01!])/g,
            "$1*"
        );

    e =
        e.replace(
            /([01])(?=\()/g,
            "$1*"
        );

    e =
        e.replace(
            /(\))(?=[01])/g,
            "$1*"
        );

    try {

        return Number(
            evaluateBinaryExpression(e)
        );

    } catch {

        throw new Error(
            "Invalid Boolean expression."
        );
    }
}


/* =========================================================
   BINARY BOOLEAN EVALUATION
========================================================= */

function evaluateBinaryExpression(expression) {

    let e = expression;

    while (/!/.test(e)) {

        e =
            e.replace(
                /!([01])/g,
                (_, bit) =>
                    bit === "1"
                        ? "0"
                        : "1"
            );
    }

    while (/[01]\*[01]/.test(e)) {

        e =
            e.replace(
                /([01])\*([01])/g,
                (_, a, b) =>
                    a === "1" &&
                    b === "1"
                        ? "1"
                        : "0"
            );
    }

    while (/[01]\+[01]/.test(e)) {

        e =
            e.replace(
                /([01])\+([01])/g,
                (_, a, b) =>
                    a === "1" ||
                    b === "1"
                        ? "1"
                        : "0"
            );
    }

    e =
        e.replace(
            /([01])([01])/g,
            (_, a, b) =>
                a === "1" &&
                b === "1"
                    ? "1"
                    : "0"
        );

    if (e === "0" || e === "1") {
        return e;
    }

    throw new Error(
        "Invalid Boolean expression."
    );
}


/* =========================================================
   EXPRESSION -> MINTERMS
========================================================= */

function expressionToMinterms(
    expression,
    variableCount
) {

    const variables =
        detectVariables(expression);

    if (!variables.length) {

        throw new Error(
            "No Boolean variables detected."
        );
    }

    if (
        variables.length !== variableCount
    ) {

        throw new Error(
            `The expression contains ${variables.length} variables: ${variables.join(", ")}. Select ${variables.length} variables.`
        );
    }

    if (variables.length > 5) {

        throw new Error(
            "Maximum 5 variables supported."
        );
    }

    const rows =
        2 ** variables.length;

    const minterms = [];
    const maxterms = [];

    for (
        let row = 0;
        row < rows;
        row++
    ) {

        const values = {};

        variables.forEach(
            (variable, index) => {

                values[variable] =
                    (
                        row >>
                        (
                            variables.length -
                            index -
                            1
                        )
                    ) & 1;
            }
        );

        const output =
            evaluateBooleanExpression(
                expression,
                values
            );

        if (output === 1) {
            minterms.push(row);
        } else {
            maxterms.push(row);
        }
    }

    return {
        variables,
        minterms,
        maxterms
    };
}


/* =========================================================
   TRUTH TABLE
========================================================= */

function generateExpressionTruthTable(
    expression
) {

    const variables =
        detectVariables(expression);

    if (!variables.length) {

        throw new Error(
            "Use variables A, B, C, D or E."
        );
    }

    if (variables.length > 5) {

        throw new Error(
            "Maximum 5 variables supported."
        );
    }

    const rows =
        2 ** variables.length;

    let html = `

        <div class="truth-table-wrapper">

            <table class="truth-table">

                <thead>

                    <tr>

                        ${variables
                            .map(
                                variable =>
                                    `<th>${variable}</th>`
                            )
                            .join("")}

                        <th>OUTPUT</th>

                    </tr>

                </thead>

                <tbody>
    `;

    for (
        let row = 0;
        row < rows;
        row++
    ) {

        const values = {};

        variables.forEach(
            (variable, index) => {

                values[variable] =
                    (
                        row >>
                        (
                            variables.length -
                            index -
                            1
                        )
                    ) & 1;
            }
        );

        const output =
            evaluateBooleanExpression(
                expression,
                values
            );

        html += `

            <tr>

                ${variables
                    .map(
                        variable =>
                            `<td>${values[variable]}</td>`
                    )
                    .join("")}

                <td>
                    <strong>
                        ${output}
                    </strong>
                </td>

            </tr>
        `;
    }

    html += `

                </tbody>

            </table>

        </div>
    `;

    return {
        html,
        variables
    };
}


/* =========================================================
   CANONICAL SOP
========================================================= */

function canonicalSOP(
    terms,
    variables
) {

    if (!terms.length) {
        return "0";
    }

    return terms
        .map(term => {

            const bits =
                term
                    .toString(2)
                    .padStart(
                        variables.length,
                        "0"
                    );

            return variables
                .split("")
                .map(
                    (variable, index) =>
                        bits[index] === "1"
                            ? variable
                            : `${variable}'`
                )
                .join("");
        })
        .join(" + ");
}


/* =========================================================
   CANONICAL POS
========================================================= */

function canonicalPOS(
    terms,
    variables
) {

    if (!terms.length) {
        return "1";
    }

    return terms
        .map(term => {

            const bits =
                term
                    .toString(2)
                    .padStart(
                        variables.length,
                        "0"
                    );

            const inside =
                variables
                    .split("")
                    .map(
                        (variable, index) =>
                            bits[index] === "0"
                                ? variable
                                : `${variable}'`
                    )
                    .join(" + ");

            return `(${inside})`;
        })
        .join(" · ");
}


/* =========================================================
   QUINE-MCCLUSKEY
========================================================= */

function minimizeBoolean(
    ones,
    dontCares,
    variableCount,
    forPOS = false
) {

    const universe =
        2 ** variableCount;

    if (!ones.length) {
        return forPOS ? "1" : "0";
    }

    if (ones.length === universe) {
        return forPOS ? "0" : "1";
    }

    const allowed =
        [
            ...new Set([
                ...ones,
                ...dontCares
            ])
        ]
        .sort((a, b) => a - b);

    let implicants =
        allowed.map(term => ({

            pattern:
                term
                    .toString(2)
                    .padStart(
                        variableCount,
                        "0"
                    ),

            terms: [term],

            used: false
        }));

    let primeImplicants = [];

    while (implicants.length) {

        const groups = {};

        implicants.forEach(item => {

            const count =
                item.pattern
                    .split("")
                    .filter(
                        x => x === "1"
                    )
                    .length;

            if (!groups[count]) {
                groups[count] = [];
            }

            groups[count].push(item);
        });

        const next = [];
        const combined = new Set();

        const keys =
            Object.keys(groups)
                .map(Number)
                .sort((a, b) => a - b);

        for (
            let i = 0;
            i < keys.length - 1;
            i++
        ) {

            const groupA =
                groups[keys[i]];

            const groupB =
                groups[keys[i + 1]];

            groupA.forEach(a => {

                groupB.forEach(b => {

                    const merged =
                        combinePatterns(
                            a.pattern,
                            b.pattern
                        );

                    if (merged) {

                        a.used = true;
                        b.used = true;

                        if (!combined.has(merged)) {

                            combined.add(merged);

                            next.push({

                                pattern: merged,

                                terms: [
                                    ...new Set([
                                        ...a.terms,
                                        ...b.terms
                                    ])
                                ],

                                used: false
                            });
                        }
                    }
                });
            });
        }

        implicants.forEach(item => {

            if (
                !item.used &&
                item.terms.some(
                    term =>
                        ones.includes(term)
                )
            ) {

                primeImplicants.push(item);
            }
        });

        implicants = next;
    }

    primeImplicants =
        uniqueImplicants(
            primeImplicants
        );

    const coverage = new Map();

    ones.forEach(term => {

        coverage.set(
            term,
            primeImplicants.filter(
                implicant =>
                    implicantCovers(
                        implicant.pattern,
                        term
                    )
            )
        );
    });

    const selected = [];

    ones.forEach(term => {

        const list =
            coverage.get(term) || [];

        if (
            list.length === 1 &&
            !selected.includes(list[0])
        ) {

            selected.push(list[0]);
        }
    });

    const covered = new Set();

    selected.forEach(implicant => {

        ones.forEach(term => {

            if (
                implicantCovers(
                    implicant.pattern,
                    term
                )
            ) {

                covered.add(term);
            }
        });
    });

    const remaining =
        ones.filter(
            term => !covered.has(term)
        );

    if (remaining.length) {

        const candidates =
            primeImplicants.filter(
                implicant =>
                    remaining.some(
                        term =>
                            implicantCovers(
                                implicant.pattern,
                                term
                            )
                    )
            );

        const best =
            findMinimumCover(
                remaining,
                candidates
            );

        selected.push(
            ...best.filter(
                x => !selected.includes(x)
            )
        );
    }

    if (!selected.length) {
        return forPOS ? "1" : "0";
    }

    if (forPOS) {

        return selected
            .map(
                implicant =>
                    implicantToPOS(
                        implicant.pattern,
                        variableCount
                    )
            )
            .join(" · ");
    }

    return selected
        .map(
            implicant =>
                implicantToSOP(
                    implicant.pattern,
                    variableCount
                )
        )
        .join(" + ");
}


/* =========================================================
   PATTERN COMBINATION
========================================================= */

function combinePatterns(a, b) {

    let differences = 0;
    let result = "";

    for (
        let i = 0;
        i < a.length;
        i++
    ) {

        if (a[i] === b[i]) {

            result += a[i];

        } else {

            if (
                a[i] === "-" ||
                b[i] === "-"
            ) {

                return null;
            }

            differences++;

            result += "-";
        }
    }

    return differences === 1
        ? result
        : null;
}


/* =========================================================
   UNIQUE IMPLICANTS
========================================================= */

function uniqueImplicants(list) {

    const map = new Map();

    list.forEach(item => {

        if (!map.has(item.pattern)) {

            map.set(
                item.pattern,
                item
            );
        }
    });

    return [...map.values()];
}


/* =========================================================
   IMPLICANT COVER
========================================================= */

function implicantCovers(
    pattern,
    term
) {

    const bits =
        term
            .toString(2)
            .padStart(
                pattern.length,
                "0"
            );

    for (
        let i = 0;
        i < pattern.length;
        i++
    ) {

        if (
            pattern[i] !== "-" &&
            pattern[i] !== bits[i]
        ) {

            return false;
        }
    }

    return true;
}


/* =========================================================
   MINIMUM COVER
========================================================= */

function findMinimumCover(
    remaining,
    candidates
) {

    let best = null;

    function search(
        index,
        chosen,
        covered
    ) {

        if (
            covered.size ===
            remaining.length
        ) {

            if (
                !best ||
                chosen.length < best.length
            ) {

                best = [...chosen];
            }

            return;
        }

        if (
            index >= candidates.length
        ) {

            return;
        }

        if (
            best &&
            chosen.length >= best.length
        ) {

            return;
        }

        for (
            let i = index;
            i < candidates.length;
            i++
        ) {

            const candidate =
                candidates[i];

            const nextCovered =
                new Set(covered);

            remaining.forEach(term => {

                if (
                    implicantCovers(
                        candidate.pattern,
                        term
                    )
                ) {

                    nextCovered.add(term);
                }
            });

            search(
                i + 1,
                [...chosen, candidate],
                nextCovered
            );
        }
    }

    search(
        0,
        [],
        new Set()
    );

    return best || [];
}


/* =========================================================
   SOP IMPLICANT
========================================================= */

function implicantToSOP(
    pattern,
    variableCount
) {

    const variables =
        "ABCDE".slice(
            0,
            variableCount
        );

    const terms = [];

    for (
        let i = 0;
        i < pattern.length;
        i++
    ) {

        if (pattern[i] === "1") {

            terms.push(
                variables[i]
            );

        } else if (
            pattern[i] === "0"
        ) {

            terms.push(
                `${variables[i]}'`
            );
        }
    }

    return terms.length
        ? terms.join("")
        : "1";
}


/* =========================================================
   POS IMPLICANT
========================================================= */

function implicantToPOS(
    pattern,
    variableCount
) {

    const variables =
        "ABCDE".slice(
            0,
            variableCount
        );

    const terms = [];

    for (
        let i = 0;
        i < pattern.length;
        i++
    ) {

        if (pattern[i] === "0") {

            terms.push(
                variables[i]
            );

        } else if (
            pattern[i] === "1"
        ) {

            terms.push(
                `${variables[i]}'`
            );
        }
    }

    return terms.length
        ? `(${terms.join(" + ")})`
        : "0";
}


/* =========================================================
   GRAY CODE
========================================================= */

function grayCode(bits) {

    if (bits === 1) {

        return ["0", "1"];
    }

    const previous =
        grayCode(bits - 1);

    return [
        ...previous.map(
            x => "0" + x
        ),

        ...previous
            .slice()
            .reverse()
            .map(
                x => "1" + x
            )
    ];
}


/* =========================================================
   K-MAP DIMENSIONS
========================================================= */

function getKMapDimensions(
    variableCount
) {

    if (variableCount === 2) {

        return {
            rowBits: 1,
            colBits: 1
        };
    }

    if (variableCount === 3) {

        return {
            rowBits: 1,
            colBits: 2
        };
    }

    if (variableCount === 4) {

        return {
            rowBits: 2,
            colBits: 2
        };
    }

    return {
        rowBits: 2,
        colBits: 3
    };
}


/* =========================================================
   K-MAP CELL TERM
========================================================= */

function kMapCellTerm(
    rowCodes,
    colCodes,
    row,
    col
) {

    return parseInt(
        rowCodes[row] +
        colCodes[col],
        2
    );
}


/* =========================================================
   VISUAL K-MAP
========================================================= */

function buildVisualKMap(
    variableCount,
    minterms,
    maxterms,
    dontCare,
    sopGroups = [],
    posGroups = []
) {

    const dimensions =
        getKMapDimensions(variableCount);

    const rowCodes =
        grayCode(dimensions.rowBits);

    const colCodes =
        grayCode(dimensions.colBits);

    const rowLabel =
        variableCount === 2
            ? "A"
            : variableCount === 3
                ? "A"
                : "AB";

    const colLabel =
        variableCount === 2
            ? "B"
            : variableCount === 3
                ? "BC"
                : variableCount === 4
                    ? "CD"
                    : "CDE";

    const totalCols = colCodes.length + 1;

    const sopMap = new Map();
    const posMap = new Map();

    sopGroups.forEach((group, index) => {
        group.covered.forEach(term => {
            if (!sopMap.has(term)) sopMap.set(term, []);
            sopMap.get(term).push(index + 1);
        });
    });

    posGroups.forEach((group, index) => {
        group.covered.forEach(term => {
            if (!posMap.has(term)) posMap.set(term, []);
            posMap.get(term).push(index + 1);
        });
    });

    let html = `
        <div class="kmap-wrapper">

            <div class="kmap-title-row">
                <div>
                    <strong>${variableCount}-Variable K-Map</strong>
                    <small>Gray-code arrangement</small>
                </div>

                <div class="kmap-legend">
                    <span><b class="legend-one">1</b> Minterm</span>
                    <span><b class="legend-zero">0</b> Maxterm</span>
                    <span><b class="legend-x">X</b> Don't-care</span>
                </div>
            </div>

            <div
                class="kmap"
                style="--cols:${totalCols};"
                role="table"
                aria-label="${variableCount}-variable Karnaugh map"
            >

                <div class="kcell khead kcorner">
                    ${rowLabel}\\${colLabel}
                </div>
    `;

    colCodes.forEach(code => {
        html += `
            <div class="kcell khead">
                ${code}
            </div>
        `;
    });

    rowCodes.forEach((rowCode, rowIndex) => {

        html += `
            <div class="kcell khead row-head">
                ${rowCode}
            </div>
        `;

        colCodes.forEach((colCode, colIndex) => {

            const term =
                kMapCellTerm(
                    rowCodes,
                    colCodes,
                    rowIndex,
                    colIndex
                );

            let value = "0";
            let className = "";
            let label = "Maxterm";

            if (dontCare.includes(term)) {
                value = "X";
                className = "x";
                label = "Don't-care";
            } else if (minterms.includes(term)) {
                value = "1";
                className = "one";
                label = "Minterm";
            } else if (maxterms.includes(term)) {
                value = "0";
                className = "zero";
                label = "Maxterm";
            }

            const sopTags = sopMap.get(term) || [];
            const posTags = posMap.get(term) || [];
            const groupClasses = [
                ...sopTags.map(g => `sop-g${g}`),
                ...posTags.map(g => `pos-g${g}`)
            ].join(" ");

            const groupTitle = [
                sopTags.length ? `SOP Group ${sopTags.join(", ")}` : "",
                posTags.length ? `POS Group ${posTags.join(", ")}` : ""
            ].filter(Boolean).join(" • ");

            html += `
                <div
                    class="kcell ${className} ${groupClasses}"
                    data-minterm="${term}"
                    role="cell"
                    title="m${term} — ${label}${groupTitle ? ` • ${groupTitle}` : ""}"
                >
                    <strong>${value}</strong>
                    <small>m${term}</small>
                </div>
            `;
        });
    });

    html += `
            </div>

            <div class="kmap-note">
                <span>Rows: ${rowLabel}</span>
                <span>Columns: ${colLabel}</span>
                <span>Adjacent cells differ by one variable.</span>
            </div>

            <div class="kmap-group-legend">
                <span class="group-chip sop-chip">SOP groups: ${sopGroups.length}</span>
                <span class="group-chip pos-chip">POS groups: ${posGroups.length}</span>
                <span class="group-chip edge-chip">Wrap-around adjacency enabled</span>
            </div>
        </div>
    `;

    return html;
}

/* =========================================================
   K-MAP GROUP ANALYSIS
========================================================= */

function analyzeKMapGroups(
    targetTerms,
    dontCare,
    variableCount,
    forPOS = false
) {

    const allAllowed =
        [
            ...new Set([
                ...targetTerms,
                ...dontCare
            ])
        ];

    if (!targetTerms.length) {
        return [];
    }

    const primes =
        getPrimeImplicants(
            allAllowed,
            targetTerms,
            variableCount
        );

    const selected =
        selectCoverForAnalysis(
            targetTerms,
            primes
        );

    return selected.map(implicant => {

        const covered =
            targetTerms.filter(
                term =>
                    implicantCovers(
                        implicant.pattern,
                        term
                    )
            );

        const usedDontCare =
            dontCare.filter(
                term =>
                    implicantCovers(
                        implicant.pattern,
                        term
                    )
            );

        const expression =
            forPOS
                ? implicantToPOS(
                    implicant.pattern,
                    variableCount
                )
                : implicantToSOP(
                    implicant.pattern,
                    variableCount
                );

        return {

            pattern:
                implicant.pattern,

            covered,

            usedDontCare,

            expression
        };
    });
}


/* =========================================================
   PRIME IMPLICANTS
========================================================= */

function getPrimeImplicants(
    allowed,
    targets,
    variableCount
) {

    let implicants =
        allowed.map(term => ({

            pattern:
                term
                    .toString(2)
                    .padStart(
                        variableCount,
                        "0"
                    ),

            terms: [term],

            used: false
        }));

    let primes = [];

    while (implicants.length) {

        const groups = {};

        implicants.forEach(item => {

            const count =
                item.pattern
                    .split("")
                    .filter(
                        x => x === "1"
                    )
                    .length;

            (
                groups[count] ||
                (groups[count] = [])
            ).push(item);
        });

        const next = [];
        const mergedPatterns =
            new Set();

        const keys =
            Object.keys(groups)
                .map(Number)
                .sort((a, b) => a - b);

        for (
            let i = 0;
            i < keys.length - 1;
            i++
        ) {

            groups[keys[i]]
                .forEach(a => {

                    groups[keys[i + 1]]
                        .forEach(b => {

                            const merged =
                                combinePatterns(
                                    a.pattern,
                                    b.pattern
                                );

                            if (merged) {

                                a.used = true;
                                b.used = true;

                                if (
                                    !mergedPatterns.has(
                                        merged
                                    )
                                ) {

                                    mergedPatterns.add(
                                        merged
                                    );

                                    next.push({

                                        pattern:
                                            merged,

                                        terms:
                                            [
                                                ...new Set([
                                                    ...a.terms,
                                                    ...b.terms
                                                ])
                                            ],

                                        used: false
                                    });
                                }
                            }
                        });
                });
        }

        implicants.forEach(item => {

            if (
                !item.used &&
                item.terms.some(
                    term =>
                        targets.includes(term)
                )
            ) {

                primes.push(item);
            }
        });

        implicants = next;
    }

    return uniqueImplicants(primes);
}


/* =========================================================
   SELECT COVER
========================================================= */

function selectCoverForAnalysis(
    targets,
    primes
) {

    const selected = [];

    targets.forEach(term => {

        const covers =
            primes.filter(
                prime =>
                    implicantCovers(
                        prime.pattern,
                        term
                    )
            );

        if (
            covers.length === 1 &&
            !selected.includes(covers[0])
        ) {

            selected.push(covers[0]);
        }
    });

    const covered = new Set();

    selected.forEach(prime => {

        targets.forEach(term => {

            if (
                implicantCovers(
                    prime.pattern,
                    term
                )
            ) {

                covered.add(term);
            }
        });
    });

    const remaining =
        targets.filter(
            term => !covered.has(term)
        );

    if (remaining.length) {

        const candidates =
            primes.filter(
                prime =>
                    remaining.some(
                        term =>
                            implicantCovers(
                                prime.pattern,
                                term
                            )
                    )
            );

        const extra =
            findMinimumCover(
                remaining,
                candidates
            );

        selected.push(
            ...extra.filter(
                x => !selected.includes(x)
            )
        );
    }

    return selected;
}


/* =========================================================
   RENDER GROUP ANALYSIS
========================================================= */

function renderGroupAnalysis(groups) {
    if (!groups.length) {
        return `<div class="group-empty">No groups required.</div>`;
    }

    return groups.map((group, index) => `
        <div class="group-card group-${index + 1}">
            <div class="group-card-head">
                <span class="group-number">G${index + 1}</span>
                <strong>Group ${index + 1}</strong>
                <span class="group-size">${group.covered.length + group.usedDontCare.length} cells</span>
            </div>
            <div class="group-row"><span>Pattern</span><code>${group.pattern}</code></div>
            <div class="group-row"><span>Covers</span><b>${group.covered.length ? group.covered.map(x => `m${x}`).join(", ") : "None"}</b></div>
            ${group.usedDontCare.length ? `<div class="group-row dontcare-row"><span>Don't-care</span><b>${group.usedDontCare.map(x => `m${x}`).join(", ")}</b></div>` : ""}
            <div class="group-term"><span>Term</span><strong>${escapeHTML(group.expression)}</strong></div>
        </div>
    `).join("");
}

/* =========================================================
   LOGIC GATES
========================================================= */

function evaluateGate(
    gate,
    inputs
) {

    switch (gate) {

        case "AND":

            return inputs.every(Boolean)
                ? 1
                : 0;

        case "OR":

            return inputs.some(Boolean)
                ? 1
                : 0;

        case "NOT":

            return inputs[0]
                ? 0
                : 1;

        case "NAND":

            return inputs.every(Boolean)
                ? 0
                : 1;

        case "NOR":

            return inputs.some(Boolean)
                ? 0
                : 1;

        case "XOR":

            return (
                inputs.filter(Boolean).length % 2
            );

        case "XNOR":

            return (
                inputs.filter(Boolean).length % 2 === 0
            )
                ? 1
                : 0;

        default:

            throw new Error(
                "Unknown gate."
            );
    }
}


/* =========================================================
   GATE EXPLANATIONS
========================================================= */

function gateExplanation(gate) {

    const explanations = {

        AND:
            "Output is 1 only when all inputs are 1.",

        OR:
            "Output is 1 when at least one input is 1.",

        NOT:
            "The NOT gate reverses the input. 0 becomes 1 and 1 becomes 0.",

        NAND:
            "NAND is NOT-AND. The output is 0 only when all inputs are 1.",

        NOR:
            "NOR is NOT-OR. The output is 1 only when all inputs are 0.",

        XOR:
            "XOR gives 1 when an odd number of inputs are 1.",

        XNOR:
            "XNOR gives 1 when an even number of inputs are 1."
    };

    return explanations[gate] ||
        "No explanation available.";
}


/* =========================================================
   GATE TRUTH TABLE
========================================================= */

function generateGateTruthTable(
    gate,
    inputCount
) {

    if (
        gate === "NOT" &&
        inputCount !== 1
    ) {

        inputCount = 1;
    }

    const rows =
        2 ** inputCount;

    let html = `

        <div class="truth-table-wrapper">

            <table class="truth-table">

                <thead>

                    <tr>
    `;

    for (
        let i = 0;
        i < inputCount;
        i++
    ) {

        html += `
            <th>
                ${String.fromCharCode(65 + i)}
            </th>
        `;
    }

    html += `
        <th>OUTPUT</th>
                    </tr>
                </thead>

                <tbody>
    `;

    for (
        let row = 0;
        row < rows;
        row++
    ) {

        const inputs = [];

        for (
            let bit = inputCount - 1;
            bit >= 0;
            bit--
        ) {

            inputs.push(
                (row >> bit) & 1
            );
        }

        const output =
            evaluateGate(
                gate,
                inputs
            );

        html += `

            <tr>

                ${inputs
                    .map(
                        value =>
                            `<td>${value}</td>`
                    )
                    .join("")}

                <td>
                    <strong>
                        ${output}
                    </strong>
                </td>

            </tr>
        `;
    }

    html += `

                </tbody>

            </table>

        </div>
    `;

    return {
        html
    };
}


/* =========================================================
   DECODER
========================================================= */

function generateDecoder(bits) {

    const outputs =
        2 ** bits;

    let html = `

        <div class="truth-table-wrapper">

            <table class="truth-table">

                <thead>

                    <tr>
    `;

    for (
        let i = bits - 1;
        i >= 0;
        i--
    ) {

        html += `
            <th>
                I${i}
            </th>
        `;
    }

    for (
        let i = 0;
        i < outputs;
        i++
    ) {

        html += `
            <th>
                Y${i}
            </th>
        `;
    }

    html += `
                    </tr>
                </thead>

                <tbody>
    `;

    for (
        let row = 0;
        row < outputs;
        row++
    ) {

        html += "<tr>";

        for (
            let bit = bits - 1;
            bit >= 0;
            bit--
        ) {

            html += `
                <td>
                    ${(row >> bit) & 1}
                </td>
            `;
        }

        for (
            let output = 0;
            output < outputs;
            output++
        ) {

            html += `
                <td>
                    ${
                        row === output
                            ? 1
                            : 0
                    }
                </td>
            `;
        }

        html += "</tr>";
    }

    html += `

                </tbody>

            </table>

        </div>
    `;

    return html;
}


/* =========================================================
   ENCODER
========================================================= */

function generateEncoder(bits) {

    const inputs =
        2 ** bits;

    let html = `

        <div class="truth-table-wrapper">

            <table class="truth-table">

                <thead>

                    <tr>
    `;

    for (
        let i = inputs - 1;
        i >= 0;
        i--
    ) {

        html += `
            <th>
                D${i}
            </th>
        `;
    }

    for (
        let i = bits - 1;
        i >= 0;
        i--
    ) {

        html += `
            <th>
                Y${i}
            </th>
        `;
    }

    html += `
                    </tr>
                </thead>

                <tbody>
    `;

    for (
        let active = 0;
        active < inputs;
        active++
    ) {

        html += "<tr>";

        for (
            let i = inputs - 1;
            i >= 0;
            i--
        ) {

            html += `
                <td>
                    ${
                        i === active
                            ? 1
                            : 0
                    }
                </td>
            `;
        }

        const binary =
            active
                .toString(2)
                .padStart(
                    bits,
                    "0"
                );

        for (
            const bit of binary
        ) {

            html += `
                <td>
                    ${bit}
                </td>
            `;
        }

        html += "</tr>";
    }

    html += `

                </tbody>

            </table>

        </div>
    `;

    return html;
}


/* =========================================================
   BOOLEAN SIMPLIFIER
========================================================= */

function simplifyBoolean(expression) {

    const variables =
        detectVariables(expression);

    if (!variables.length) {

        throw new Error(
            "No Boolean variables detected."
        );
    }

    if (variables.length > 5) {

        throw new Error(
            "Maximum 5 variables supported."
        );
    }

    /*
     * Truth-table based simplification gives
     * considerably better results than simple
     * regex replacement.
     */

    const data =
        expressionToMinterms(
            expression,
            variables.length
        );

    return minimizeBoolean(
        data.minterms,
        [],
        variables.length,
        false
    );
}


/* =========================================================
   SEARCH
========================================================= */

function searchTools(query) {

    const filter =
        $(".filter.active")
            ?.dataset.filter ||
        "all";

    renderTools(
        filter,
        query
    );
}


/* =========================================================
   HERO SEARCH
========================================================= */

function runSearch() {

    const hero =
        $("#heroSearch");

    if (!hero) return;

    const query =
        hero.value.trim();

    if ($("#search")) {
        $("#search").value = query;
    }

    location.hash = "tools";

    setTimeout(
        () =>
            searchTools(query),
        30
    );
}


/* =========================================================
   THEME
========================================================= */

function setupTheme() {

    const saved =
        localStorage.getItem(
            "dld-theme"
        );

    if (saved) {

        document.documentElement
            .dataset.theme =
            saved;
    }

    $("#theme")
        ?.addEventListener(
            "click",
            () => {

                const current =
                    document.documentElement
                        .dataset.theme ||
                    "dark";

                const next =
                    current === "dark"
                        ? "light"
                        : "dark";

                document.documentElement
                    .dataset.theme =
                    next;

                localStorage.setItem(
                    "dld-theme",
                    next
                );
            }
        );
}


/* =========================================================
   COPY
========================================================= */

function setupCopy() {

    $("#copy")
        ?.addEventListener(
            "click",
            async () => {

                const result =
                    $("#result");

                if (!result) return;

                try {

                    await navigator
                        .clipboard
                        .writeText(
                            result.innerText
                        );

                    toast(
                        "Copied",
                        "Result copied to clipboard."
                    );

                } catch {

                    toast(
                        "Copy failed"
                    );
                }
            }
        );
}


/* =========================================================
   CATEGORIES
========================================================= */

function setupCategories() {

    $$("[data-cat]")
        .forEach(button => {

            button.onclick = () => {

                const category =
                    button.dataset.cat;

                location.hash = "tools";

                setTimeout(
                    () => {

                        $$(".filter")
                            .forEach(
                                filter => {

                                    filter.classList.toggle(
                                        "active",
                                        filter.dataset.filter ===
                                            category
                                    );
                                }
                            );

                        renderTools(category);

                    },
                    20
                );
            };
        });
}


/* =========================================================
   FILTERS
========================================================= */

function setupFilters() {

    $$(".filter")
        .forEach(button => {

            button.onclick = () => {

                $$(".filter")
                    .forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );

                button.classList.add("active");

                renderTools(
                    button.dataset.filter,
                    $("#search")
                        ?.value || ""
                );
            };
        });
}


/* =========================================================
   SEARCH INPUT
========================================================= */

function setupSearch() {

    const search =
        $("#search");

    if (!search) return;

    /*
     * No permanent blue/white styling here.
     * CSS controls the appearance.
     */

    search.addEventListener(
        "input",
        event => {

            searchTools(
                event.target.value
            );
        }
    );

    search.addEventListener(
        "keydown",
        event => {

            if (event.key !== "Enter") {
                return;
            }

            const query =
                search.value
                    .trim()
                    .toLowerCase();

            if (!query) return;

            const match =
                TOOLS.find(
                    tool =>
                        `${tool.name} ${tool.desc}`
                            .toLowerCase()
                            .includes(query)
                );

            if (match) {
                openTool(match.id);
            }
        }
    );
}


/* =========================================================
   MOBILE MENU
========================================================= */

function setupMenu() {

    const menu = $("#menu");

    if (!menu) return;

    menu.onclick = () => {

        const nav = $("nav");

        if (!nav) return;

        nav.classList.toggle(
            "mobile-open"
        );
    };

    $("nav")?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            $("nav")?.classList.remove("mobile-open");
        });
    });
}


/* =========================================================
   HASH ROUTING
========================================================= */

function handleHash() {

    let hash =
        location.hash
            .slice(1)
            .toLowerCase();

    if (!PAGES.includes(hash)) {
        hash = "home";
    }

    showPage(hash);

    if (hash === "favorites") {
        renderFavorites();
    }
}


/* =========================================================
   KEYBOARD
========================================================= */

function setupKeyboard() {

    document.addEventListener(
        "keydown",
        event => {

            if (
                (
                    event.ctrlKey ||
                    event.metaKey
                ) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                $("#search")?.focus();
            }

            if (event.key === "Escape") {

                $("#search")?.blur();
            }
        }
    );
}


/* =========================================================
   YEAR
========================================================= */

function setupYear() {

    const year = $("#year");

    if (year) {

        year.textContent =
            new Date()
                .getFullYear();
    }
}


/* =========================================================
   INITIALIZATION
========================================================= */

function init() {

    renderTools();

    renderPopular();

    renderFavorites();

    setupTheme();

    setupCopy();

    setupCategories();

    setupFilters();

    setupSearch();

    setupMenu();

    setupKeyboard();

    setupYear();


    /*
     * Hero search button support.
     */

    $("#heroSearchBtn")
        ?.addEventListener(
            "click",
            runSearch
        );


    $("#heroSearch")
        ?.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter"
                ) {

                    runSearch();
                }
            }
        );


    $("#back")
        ?.addEventListener(
            "click",
            () => {

                location.hash = "tools";
            }
        );


    window.addEventListener(
        "hashchange",
        handleHash
    );


    handleHash();
}


/* =========================================================
   GLOBAL ERROR PROTECTION
========================================================= */

window.addEventListener(
    "error",
    event => {

        console.error(
            "DLD Toolkit error:",
            event.error ||
            event.message
        );
    }
);


/* =========================================================
   GLOBAL API
========================================================= */

window.DLDToolkit = {

    tools: TOOLS,

    openTool,

    renderTools,

    solveKMap: calculate,

    evaluateGate,

    convertValue,

    minimizeBoolean,

    expressionToMinterms,

    buildVisualKMap,

    generateDecoder,

    generateEncoder,

    generateExpressionTruthTable
};


/* =========================================================
   START
========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        init
    );

} else {

    init();
}
