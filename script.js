
const slides = document.querySelectorAll(".slide");

// console.log(slides);

let counter = 0;
let sideCounter = 0;

slides.forEach((slide, index) => {
    slide.style.left = `${index * 100}%`;
});

const goPrev = () => {
    counter--;
    if (counter < 0) counter = slides.length - 1;
    slideImage();
    sideImg();
    sidebull();
}

const goNext = () => {
    counter++;
    if (counter >= slides.length) counter = 0;
    slideImage();
    sideImg();
    sidebull();
}

const slideImage = () => {
    slides.forEach((slide) => {
        slide.style.transform = `translateX(-${counter * 100}%)`;

    });
};

// side image

const sideImages = document.querySelectorAll(".sideImage");

// console.log(sideImages);

sideImages.forEach((sideImage, position) => {
    sideImage.style.bottom = `${position * 80}%`;
});


const sideImg = () => {
    sideImages.forEach((sideImage, index) => {
        sideImage.style.transform = `translateY(-${counter * 80}%)`;
        if (index === counter) {
            sideImage.classList.add("active");
        } else {
            sideImage.classList.remove("active");
        }
    });
}

// bullete point

const bulletes = document.querySelectorAll(".bullete");

// console.log(bulletes);

const sidebull = () => {
    bulletes.forEach((bullete, index) => {
        if (counter === index) {
            bullete.style.opacity = "1";
        } else {
            bullete.style.opacity = "0.5";
        }
    });

}

// text edite
let activeText = null;
function addText() {

    const activeImg = slides[counter];
    const newText = document.createElement('div');
    newText.className = "text-box";
    newText.contentEditable = true;
    newText.innerText = "Type here...";

    activeImg.appendChild(newText);
    //autoResize(newText);
    makeDraggable(newText);
    newText.addEventListener('click', () => {
        if (activeText)
            activeText.classList.remove("active-text");
        activeText = newText;
        activeText.classList.add("active-text");
    });
}









// Rest of your formatting functions remain same




function makeDraggable(el) {
    let isDragging = false;
    let offsetX, offsetY;

    el.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
        if (activeText) activeText.classList.remove("active-text");
        activeText = el;
        activeText.classList.add("active-text");
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            el.style.left = (e.clientX - offsetX) + "px";
            el.style.top = (e.clientY - offsetY) + "px";
        }
    });
    document.addEventListener('mouseup', () => {
        isDragging = false
    });
}

//formatting function






function makeBold() {
    if (activeText) {
        activeText.style.fontWeigth = activeText.style.fontWeigth === 'bold' ? 'normal' : 'bold';
    }
}

function makeItalic() {
    if (activeText) {
        activeText.style.fontStyle = activeText.style.fontStyle === 'italic' ? 'normal' : 'italic';
    }
}

function makeUnderline() {
    if (activeText) {
        activeText.style.textDecoration = activeText.style.textDecoration === 'underline' ? 'none' : 'underline';
    }
}

function makeStrike() {
    if (activeText) {
        activeText.style.textDecoration = activeText.style.textDecoration === 'line-through' ? 'none' : 'line-through';
    }
}

function incFont() {
    if (activeText) {
        let size = parseInt(window.getComputedStyle(activeText).fontSize);
        activeText.style.fontSize = (size + 2) + "px";
    }
}

function decFont() {
    if (activeText) {
        let size = parseInt(window.getComputedStyle(activeText).fontSize);
        activeText.style.fontSize = (size - 2) + "px";
    }
}

function changFont(font) {
    if (activeText) {
        activeText.style.fontFamily = font;
    }
}

function changeColor(color) {
    if (activeText) {
        activeText.style.color = color;
    }
}

function changeBg(color) {
    if (activeText) {
        activeText.style.backgroundColor = color;
    }
}

function alignLeft() {
    if (activeText)
        activeText.style.textAlign = "left";
}

function alignCenter() {
    if (activeText)
        activeText.style.textAlign = "center";
}

function alignRight() {
    if (activeText)
        activeText.style.textAlign = "right";
}

function toggleShadow() {
    if (activeText) {
        activeText.style.textShadow = activeText.style.textShadow ? "" : "2px 2px 5px rgba(0,0,0,0.5)";
    }
}

function deleteText() {
    if (activeText) {
        // activeImg.removeChild(activeText);
        activeText.parentElement.removeChild(activeText);
        activeText = null;
    }
}

