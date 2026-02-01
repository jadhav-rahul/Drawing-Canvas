# Real-Time Collaborative Drawing Canvas

## Project Overview
This project is a real-time collaborative drawing application that allows multiple users to draw on a shared canvas simultaneously. It allows for seamless synchronization of drawing actions across all connected clients. This application was built to demonstrate proficiency in full-stack development using Node.js and real-time communication technologies.

## Features
- **Real-Time Synchronization**: Drawing strokes are broadcast instantly to all other connected users.
- **Multi-User Support**: Multiple clients can interact with the canvas at the same time.
- **Customizable Tools**: Users can select drawing colors and adjust brush sizes.
- **Responsive Canvas**: The layout is designed to be clean and usable.
- **Status Indicator**: Visual feedback on connection status (Connecting/Connected/Disconnected).

## Tech Stack
- **Frontend**: HTML5 Canvas, Vanilla CSS (Glassmorphism design), Vanilla JavaScript.
- **Backend**: Node.js, Express.
- **Real-Time Communication**: Socket.IO.
- **Typography**: Google Fonts (Outfit).

## How It Works
The application uses a client-server architecture powered by **Socket.IO**:
1.  **Event Capture**: When a user draws on the canvas, the client captures mouse coordinates (`mousedown`, `mousemove`).
2.  **Data Transmission**: The client emits a `drawing` event to the server containing the stroke data (coordinates, color, line width).
3.  **Broadcasting**: The server receives this event and immediately broadcasts it to all *other* connected clients.
4.  **Rendering**: Connected clients receive the data and render the same stroke on their local canvas, achieving real-time synchronization.

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher) installed on your machine.

### Steps
1.  **Clone the repository** (if applicable) or navigate to the project folder.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the server**:
    ```bash
    npm start
    ```
    (Or runs `node server/server.js`)
4.  **Open the application**:
    Open your web browser and navigate to:
    `http://localhost:3000`

## Testing Approach
To verify the collaborative features:
1.  Open the application in one browser tab.
2.  Open the same URL (`http://localhost:3000`) in a second tab or a different browser window.
3.  Draw in the first tab and observe the strokes appearing instantly in the second tab.
4.  Test different colors and brush sizes to ensure attributes are synced correctly.

## Limitations
- **No Persistence**: Drawings are not saved to a database. If you refresh the page, the canvas clears.
- **History**: There is no "undo" or "redo" functionality.
- **Concurrency**: While robust for a basic demo, extremely high concurrent user counts might require optimization of the broadcasting frequency.

## Future Improvements
- **Drawing History**: Implement state management to preserve existing drawings for new users who join late.
- **Rooms**: Allow users to create private drawing rooms.
- **Save Feature**: Add functionality to export the canvas as an image file.
- **Mobile Support**: Improve touch event handling for mobile devices.
