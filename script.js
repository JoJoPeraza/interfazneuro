const imageContainer = document.getElementById('image-container');
const startButton = document.getElementById('start-button');
const nextButton = document.getElementById('next-button');
const message = document.getElementById('message');
const counter = document.getElementById('counter');

// IMÁGENES
const images = [
    'venado.jpg',
    'Skyline_de_Monterrey.jpg',
    'Great_Wave_off_Kanagawa2.jpg'
];

let currentImageIndex = 0;

// GRID
const rows = 5;
const cols = 5;
const pieceSize = 100;
const totalPieces = rows * cols;

let piecesArray = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createPieces() {
    imageContainer.innerHTML = '';

    const imageUrl = images[currentImageIndex];

    imageContainer.style.display = "grid";
    imageContainer.style.gridTemplateColumns = `repeat(${cols}, ${pieceSize}px)`;
    imageContainer.style.gridTemplateRows = `repeat(${rows}, ${pieceSize}px)`;
    imageContainer.style.gap = "2px";
    imageContainer.style.justifyContent = "center";

    piecesArray = [];

    for (let i = 0; i < totalPieces; i++) {
        piecesArray.push(i);
    }

    shuffle(piecesArray);

    piecesArray.forEach((value) => {
        const piece = document.createElement('div');
        piece.classList.add('piece');
        piece.setAttribute('draggable', true);

        piece.dataset.correct = value;

        const x = (value % cols) * -pieceSize;
        const y = Math.floor(value / cols) * -pieceSize;

        piece.style.width = `${pieceSize}px`;
        piece.style.height = `${pieceSize}px`;

        piece.style.backgroundImage = `url(${imageUrl})`;
        piece.style.backgroundPosition = `${x}px ${y}px`;
        piece.style.backgroundSize = `${cols * pieceSize}px ${rows * pieceSize}px`;

        addDragEvents(piece);
        imageContainer.appendChild(piece);
    });

    updateCounter(); // 🔥 iniciar contador
}

// DRAG & DROP
let draggedPiece = null;

function addDragEvents(piece) {
    piece.addEventListener('dragstart', () => {
        draggedPiece = piece;
    });

    piece.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    piece.addEventListener('drop', () => {
        if (draggedPiece !== piece) {
            swapPieces(draggedPiece, piece);
            updateCounter(); // 🔥 actualizar contador
            checkWin();
        }
    });
}

function swapPieces(p1, p2) {
    const temp = document.createElement('div');

    imageContainer.insertBefore(temp, p1);
    imageContainer.insertBefore(p1, p2);
    imageContainer.insertBefore(p2, temp);

    imageContainer.removeChild(temp);
}

// 🔥 CONTADOR
function updateCounter() {
    const pieces = document.querySelectorAll('.piece');
    let correct = 0;

    pieces.forEach((piece, index) => {
        if (parseInt(piece.dataset.correct) === index) {
            correct++;
        }
    });

    counter.innerText = `Correct pieces: ${correct} / ${totalPieces}`;
}

// VICTORIA
function checkWin() {
    const pieces = document.querySelectorAll('.piece');
    let correct = 0;

    pieces.forEach((piece, index) => {
        if (parseInt(piece.dataset.correct) === index) {
            correct++;
        }
    });

    if (correct === totalPieces) {
        message.innerText = '🎉 Puzzle solved!';
        nextButton.style.display = 'inline-block';
    }
}

// BOTÓN INICIAR
startButton.addEventListener('click', () => {
    message.innerText = '';
    nextButton.style.display = 'none';
    currentImageIndex = 0;
    createPieces();
});

// SIGUIENTE IMAGEN
nextButton.addEventListener('click', () => {
    currentImageIndex++;

    if (currentImageIndex < images.length) {
        message.innerText = '';
        nextButton.style.display = 'none';
        createPieces();
    } else {
        message.innerText = '🏁 All puzzles completed!';
        imageContainer.innerHTML = '';
        counter.innerText = '';
    }
});