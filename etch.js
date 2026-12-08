const resizeBtn = document.querySelector('.resize');
const blackBtn = document.querySelector('.black');
const rainbowBtn = document.querySelector('.rainbow');
const shadeBtn = document.querySelector('.shade');
const clearBtn = document.querySelector('.clear');
const gridSize = document.querySelector('#grid-size');
const container = document.querySelector('.container');

let size = 16;
let mode = "black";

function createGrid(size) {
    container.innerHTML = "";

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = 100/size + "%"; 
        square.style.height = 100/size + "%"; 

        let darkness = 0;

        square.addEventListener('mouseenter', () => {
            if (mode === "black") {
                square.style.backgroundColor = "black";
                darkness = 1;
            } else if (mode === "rainbow") {
                square.style.backgroundColor = getRandomColor();
                darkness = 0;
            } else if (mode === "shade") {
                darkness = Math.min(darkness + 0.1, 1);
                square.style.backgroundColor = "rgba(0, 0, 0, "+ darkness + ")";
            }
        });

        container.appendChild(square);
    }

    gridSize.textContent = size + 'x' + size + ' Grid';
    
}

resizeBtn.addEventListener('click', () => {
    const input = prompt('Enter a number between 1 and 100:');

    if (input === null) {
        return;
    }
    const newSize = Number(input);

    if (!Number.isInteger(newSize) || newSize < 1 || newSize > 100 || isNaN(newSize)) {
        alert('Please enter a whole number between 1 and 100.')
        return;
    }
    size = newSize;
    createGrid(size);
});

function getRandomColor() {
    const rainbowColor = Math.floor(Math.random()*16777215);
    return "#" + rainbowColor;
}

function changeMode(newMode, button) {
    mode = newMode;

    blackBtn.classList.remove("active");
    rainbowBtn.classList.remove("active");
    shadeBtn.classList.remove("active");

    button.classList.add("active");
}

clearBtn.addEventListener('click', () => {
    createGrid(size);
});

blackBtn.addEventListener('click', () => {
    changeMode('black', blackBtn);
});

rainbowBtn.addEventListener('click', () => {
    changeMode('rainbow', rainbowBtn);
});

shadeBtn.addEventListener('click', () => {
    changeMode('shade', shadeBtn);
});

createGrid(size);
changeMode('black', blackBtn);

