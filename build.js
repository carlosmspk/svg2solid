#!/usr/bin/env node

const sass = require('sass');
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

// Create dist directory if it doesn't exist
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// Compile SASS to CSS
console.log('Compiling SASS...');
try {
    const sassPath = path.join(__dirname, 'sass', 'style.scss');
    const cssPath = path.join(distDir, 'style.css');

    const result = sass.renderSync({
        file: sassPath,
        outputStyle: 'compressed',
    });

    fs.writeFileSync(cssPath, result.css);
    console.log('✓ SASS compiled successfully');
} catch (err) {
    console.error('✗ SASS compilation failed:', err);
    process.exit(1);
}

// Bundle JavaScript with esbuild
console.log('Bundling JavaScript...');
try {
    esbuild.buildSync({
        entryPoints: [path.join(__dirname, 'src', 'index.js')],
        bundle: true,
        outfile: path.join(distDir, 'index.js'),
        format: 'esm',
        loader: {
            '.js': 'js',
        },
        external: ['electron'],
        logLevel: 'info',
    });
    console.log('✓ JavaScript bundled successfully');
} catch (err) {
    console.error('✗ JavaScript bundling failed:', err);
    process.exit(1);
}

// Copy HTML files
console.log('Copying HTML files...');
const srcHtmlPath = path.join(__dirname, 'src', 'index.html');
const distHtmlPath = path.join(distDir, 'index.html');
try {
    fs.copyFileSync(srcHtmlPath, distHtmlPath);
    console.log('✓ HTML files copied successfully');
} catch (err) {
    console.error('✗ HTML copy failed:', err);
    process.exit(1);
}

// Copy assets
console.log('Copying assets...');
const assetsSrc = path.join(__dirname, 'assets');
const assetsDest = path.join(distDir, 'assets');

function copyDir(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    const files = fs.readdirSync(src);
    files.forEach(file => {
        const srcPath = path.join(src, file);
        const destPath = path.join(dest, file);
        if (fs.statSync(srcPath).isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    });
}

if (fs.existsSync(assetsSrc)) {
    copyDir(assetsSrc, assetsDest);
    console.log('✓ Assets copied successfully');
} else {
    console.log('⚠ Assets directory not found, skipping');
}

console.log('✓ Build preparation complete!');
