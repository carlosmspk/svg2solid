.PHONY: clean dev dev-server format build build-win build-mac build-linux install

dev: node_modules
	@echo "Starting Electron development server..."
	npm run dev

dev-server: node_modules
	@echo "Starting dev server on http://localhost:3000"
	npm run start

node_modules: package.json package-lock.json
	npm install
	touch node_modules

format: node_modules
	npx prettier --ignore-unknown --write '**'

build: node_modules
	npm run build

build-win: node_modules
	npm run build:win

build-mac: node_modules
	npm run build:mac

build-linux: node_modules
	npm run build:linux

install: clean node_modules
	@echo "Installation complete!"

clean:
	rm -rf node_modules
	rm -rf dist
	rm -rf out

help:
	@echo "Available commands:"
	@echo "  make dev          - Run the Electron app in development mode"
	@echo "  make dev-server   - Start the dev server (run in separate terminal with 'make dev')"
	@echo "  make format       - Format code with Prettier"
	@echo "  make build        - Build for current platform"
	@echo "  make build-win    - Build Windows installer"
	@echo "  make build-mac    - Build macOS app"
	@echo "  make build-linux  - Build Linux app"
	@echo "  make clean        - Remove node_modules and build artifacts"
	@echo "  make install      - Clean install dependencies"