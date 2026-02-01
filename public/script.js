const socket = io();
const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const statusText = document.getElementById('status');
const clearBtn = document.getElementById('clearBtn');

// Drawing state
let isDrawing = false;
let currentX = 0;
let currentY = 0;

// Configuration
let color = colorPicker.value;
let size = parseInt(brushSize.value);

// --- Initialization ---

function resizeCanvas() {
    // Set canvas size to a fixed reasonable size or responsive to container
    // For this demo, let's make it fairly large but fits on screen minus header/footer
    // We get the container size
    const container = document.querySelector('.canvas-container');
    // Using simple fixed size for consistency across clients for this basic demo
    // Ideally you'd want a virtual coordinate system, but for a simple interview demo,
    // fixed pixel capability is easier to explain.
    canvas.width = 800; // Fixed width
    canvas.height = 600; // Fixed height

    // Fill background with dark color matching CSS
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Initial resize
resizeCanvas();

// --- Event Listeners Helper ---

// Triggered when any tool option changes
colorPicker.addEventListener('change', (e) => color = e.target.value);
brushSize.addEventListener('input', (e) => size = parseInt(e.target.value));
clearBtn.addEventListener('click', () => {
    // Clear local
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Note: In a real app we'd emit a 'clear' event too, 
    // but the prompt didn't strictly require it, focusing on drawing sync.
});

// --- Drawing Logic ---

// Helper to get correct coordinates relative to canvas
function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

// 1. Mouse Down: Start drawing
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    const pos = getPos(e);
    currentX = pos.x;
    currentY = pos.y;

    // Draw a dot in case user just clicks
    drawOnCanvas(currentX, currentY, currentX, currentY, color, size, true);
});

// 2. Mouse Move: Draw line while moving
canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;

    const pos = getPos(e);
    const newX = pos.x;
    const newY = pos.y;

    drawOnCanvas(currentX, currentY, newX, newY, color, size, true);

    // Update current position for next segment
    currentX = newX;
    currentY = newY;
});

// 3. Mouse Up / Out: Stop drawing
canvas.addEventListener('mouseup', () => isDrawing = false);
canvas.addEventListener('mouseout', () => isDrawing = false);


// --- Core Drawing Function ---
function drawOnCanvas(x0, y0, x1, y1, color, width, emit) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round'; // Smooth edges
    ctx.stroke();
    ctx.closePath();

    if (!emit) return; // If it's a remote drawing, don't emit again (infinite loop prevention)

    // Send data to server
    socket.emit('drawing', {
        x0: x0,
        y0: y0,
        x1: x1,
        y1: y1,
        color: color,
        width: width
    });
}


// --- Socket Events ---

socket.on('connect', () => {
    statusText.innerText = 'Connected via Socket.IO';
    statusText.style.color = '#4ade80'; // Green
});

socket.on('disconnect', () => {
    statusText.innerText = 'Disconnected';
    statusText.style.color = '#f87171'; // Red
});

// Listen for drawing events from OTHER users
socket.on('drawing', (data) => {
    drawOnCanvas(data.x0, data.y0, data.x1, data.y1, data.color, data.width, false);
});
