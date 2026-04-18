# svg2solid

Turn SVGs into multicolour 3D prints!

![image](https://github.com/erkannt/svg2solid/assets/19282025/65200d2f-2a2d-45d9-9f23-b912aabdc154)

![](assets/printed.jpeg)

## About

svg2solid is an Electron application that converts 2D SVG files into 3D models suitable for multicolour 3D printing. It uses Three.js for 3D visualization and allows you to:

- Load SVG files
- Set extrusion depth for each color
- Visualize the 3D model in real-time
- Export as STL files for 3D printing

## Requirements

- Node.js 16.x or later
- npm 8.x or later

## Installation

1. Clone the repository
2. Install dependencies:

```bash
make install
# or
npm install
```

## Development

To run the app in development mode with hot-reloading:

```bash
make dev
```

This will start both the dev server and Electron app concurrently. The dev server runs on `http://localhost:3000` and the Electron app will connect to it.

Alternatively, you can run them separately in two terminal windows:

```bash
# Terminal 1
npm run dev:server

# Terminal 2
npm run dev:electron
```

## Building

To build the application for your platform:

```bash
make build
```

### Platform-specific builds

```bash
# Windows (NSIS installer + portable)
make build-win

# macOS (DMG + ZIP)
make build-mac

# Linux (AppImage + DEB)
make build-linux
```

The built applications will be in the `out/` directory.

## Tips for SVG Preparation

Make sure the various colours in the SVG are non-overlapping paths.

### In Inkscape:

1. Convert all objects into paths (Paths > Objects to Path)
2. Convert any strokes into paths (Paths > Stroke to path)
3. Duplicate any overlapping colour and subtract it from the covered colour (Edit > Duplicate; Path > Difference)

### For a solid coloured base:

1. Select the colour that bounds your object
2. Duplicate it
3. Path > Break apart
4. Delete all paths inside the bounding path
5. Make it a different colour from all others
6. **Set depth to a negative number**

To preserve detail, use 'Arachne' slicing.

## Available Commands

```bash
make dev          # Run the Electron app in development mode
make dev-server   # Start just the dev server (run with 'make dev' in another terminal)
make format       # Format code with Prettier
make build        # Build for current platform
make build-win    # Build Windows installer
make build-mac    # Build macOS app
make build-linux  # Build Linux app
make clean        # Remove dependencies and build artifacts
make install      # Clean install dependencies
make help         # Show all available commands
```

## Project Structure

```
.
├── src/
│   ├── main.js              # Electron main process
│   ├── preload.js           # Electron preload script
│   ├── dev-server.js        # Development server
│   ├── index.html           # Main HTML file
│   ├── index.js             # Application entry point
│   ├── render-svg.js        # SVG rendering logic
│   ├── setup-scene.js       # Three.js scene setup
│   └── example-svg.js       # Example SVG data
├── sass/                     # SCSS stylesheets
├── assets/                   # Images and favicon
├── build.js                  # Build script
├── package.json              # Dependencies and build config
└── Makefile                  # Make commands
```

## License

MIT

## Source Code

[GitHub Repository](https://github.com/erkannt/svg2solid)
