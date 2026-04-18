# Electron Migration Summary

This document summarizes the changes made to convert the svg2solid web app to an Electron desktop application.

## Changes Made

### 1. **package.json** - Updated dependencies and scripts
   - Removed Parcel build tool and related dependencies
   - Added Electron, electron-builder, esbuild, express, sass, concurrently, and wait-on
   - Added scripts:
     - `dev`: Runs dev server and Electron app concurrently
     - `dev:electron`: Waits for dev server then launches Electron
     - `dev:server`: Runs the development server on port 3000
     - `build`: Prepares build and uses electron-builder
     - `build:prepare`: Runs the build.js script
     - `build:win/mac/linux`: Platform-specific builds
   - Added electron-builder configuration with support for NSIS, macOS DMG, and Linux AppImage

### 2. **src/main.js** - New Electron main process
   - Creates application window
   - Handles app lifecycle events (ready, window-all-closed, activate)
   - Supports development mode with dev server or production mode with bundled assets
   - Implements application menu with Edit and Developer options
   - Uses context isolation and preload script for security

### 3. **src/preload.js** - New security preload script
   - Exposes safe Electron APIs to the renderer process
   - Implements context isolation best practices

### 4. **src/dev-server.js** - New development server
   - Express server running on localhost:3000
   - Dynamically compiles SASS files on request
   - Serves static assets from src and root directories
   - Includes source maps for easier debugging

### 5. **src/index.html** - Updated for Electron
   - Removed web-specific meta tags (Open Graph, Twitter, web manifest)
   - Updated stylesheet path from `/sass/style.scss` to `./sass/style.css`
   - Updated script paths from `index.js` to `./index.js`
   - Updated all asset paths to relative paths (e.g., `./assets/`)

### 6. **build.js** - New build script
   - Compiles SASS to CSS (compressed for production)
   - Bundles JavaScript using esbuild
   - Copies HTML files
   - Copies assets directory
   - Creates dist/ directory with all production-ready files

### 7. **Makefile** - Updated with Electron commands
   - `make dev` - Start development with dev server + Electron
   - `make dev-server` - Start just the dev server
   - `make format` - Format code with Prettier
   - `make build` - Build for current platform
   - `make build-win/mac/linux` - Platform-specific builds
   - `make clean` - Remove build artifacts
   - `make install` - Clean install dependencies
   - `make help` - Show all commands

### 8. **README.md** - Comprehensive documentation
   - Updated with Electron app instructions
   - Development and build instructions
   - Tips for SVG preparation
   - Project structure overview

## File Structure

```
svg2solid/
├── src/
│   ├── main.js              # Electron main process (NEW)
│   ├── preload.js           # Security preload script (NEW)
│   ├── dev-server.js        # Dev server (NEW)
│   ├── index.html           # Updated for Electron
│   ├── index.js             # Application entry point (unchanged)
│   ├── render-svg.js        # SVG rendering (unchanged)
│   ├── setup-scene.js       # Scene setup (unchanged)
│   └── example-svg.js       # Example data (unchanged)
├── sass/                    # SCSS files (unchanged)
├── assets/                  # Images and favicon (unchanged)
├── build.js                 # Build script (NEW)
├── package.json             # Updated with Electron config
├── Makefile                 # Updated with new commands
├── README.md               # Updated documentation
└── .gitignore              # Already present
```

## Development Workflow

### Development
```bash
npm install
make dev
```

This runs both the dev server and Electron app. The app will connect to the dev server on localhost:3000, allowing hot-reloading of assets.

### Building
```bash
make build            # Current platform
make build-win        # Windows
make build-mac        # macOS
make build-linux      # Linux
```

Built applications will be in the `out/` directory.

## Key Features

1. **Cross-platform**: Builds for Windows, macOS, and Linux
2. **Development mode**: Hot-reloading with dev server
3. **Security**: Context isolation with preload scripts
4. **Modern bundling**: Uses esbuild for efficient JavaScript bundling
5. **SASS compilation**: Automatic CSS compilation
6. **Electron Builder**: Professional installers for each platform

## Dependencies

### Production
- three: 3D graphics library
- file-saver: File download utility
- jszip: ZIP file creation

### Development
- electron: Desktop app framework
- electron-builder: Build and package Electron apps
- esbuild: Fast JavaScript bundler
- express: Development server
- sass: SCSS compiler
- prettier: Code formatter
- concurrently: Run multiple commands
- wait-on: Wait for URL availability

## Next Steps

1. Install dependencies: `npm install`
2. Run in development: `make dev`
3. Build for distribution: `make build-win` (or build-mac, build-linux)
4. Test on each platform before release

## Migration Notes

- The application logic in src/index.js, render-svg.js, setup-scene.js, and example-svg.js remains unchanged
- SASS compilation is now automatic and handled by the build script
- The dev server handles on-the-fly SASS compilation during development
- Production builds use electron-builder to create platform-specific installers
