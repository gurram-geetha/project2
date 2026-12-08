
// Selecting HTML elements

let htmlCode = document.getElementById("htmlCode");

let cssCode = document.getElementById("cssCode");

let jsCode = document.getElementById("jsCode");

let preview = document.getElementById("preview");

let runBtn = document.getElementById("runBtn");

let clearBtn = document.getElementById("clearBtn");

let resetBtn = document.getElementById("resetBtn");


// Default code

let defaultHTML = "<h1>Hello World!</h1><p>Welcome to my editor.</p>";

let defaultCSS = "body { text-align: center; color: green; }";

let defaultJS = "console.log('Code is running!');";


// Add default code

htmlCode.value = defaultHTML;

cssCode.value = defaultCSS;

jsCode.value = defaultJS;


// Dynamic preview function

function runCode() {

    let html = htmlCode.value;

    let css = cssCode.value;

    let js = jsCode.value;


    let output = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                ${css}
            </style>
        </head>

        <body>

            ${html}

            <script>
                ${js}
            <\/script>

        </body>
        </html>
    `;


    preview.srcdoc = output;

}


// Run button

runBtn.addEventListener("click", function() {

    runCode();

});


// Automatic live preview

htmlCode.addEventListener("input", runCode);

cssCode.addEventListener("input", runCode);

jsCode.addEventListener("input", runCode);


// Clear button

clearBtn.addEventListener("click", function() {

    htmlCode.value = "";

    cssCode.value = "";

    jsCode.value = "";

    preview.srcdoc = "";

});


// Reset button

resetBtn.addEventListener("click", function() {

    htmlCode.value = defaultHTML;

    cssCode.value = defaultCSS;

    jsCode.value = defaultJS;

    runCode();

});


// Initial preview

runCode();
