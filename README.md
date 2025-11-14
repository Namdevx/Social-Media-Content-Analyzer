## Social Media Content Analyzer

A small React + Vite application that extracts text from PDFs and images (OCR) and provides analysis and suggestions to optimize social media content.

## Features

- Upload PDF or image files and extract text using OCR.
- View extracted text in a scrollable panel.
- See quick counts (pages, words, characters).
- Small, responsive UI built with Tailwind CSS and shadcn components.

## Quick Start

Requirements: Node.js (LTS) and npm.

```powershell
# from the project root
npm install
npm run dev
```

Open http://localhost:5173 in your browser (Vite will print the exact URL).

## Build & Preview

```powershell
npm run build
npm run preview
```

## Project Layout

- `src/` — React components, hooks, pages
	- `components/` — UI components (toaster, file upload, extracted content)
	- `hooks/` — custom hooks (toast)
	- `pages/` — top-level pages (`Index.tsx`, `NotFound.tsx`)
- `public/` — static files (icons, images)
- `vite.config.ts` — Vite configuration


## Development Tips

- If you see a missing package error after edits, run:

```powershell
npm install
```

- To clean and reinstall dependencies:

```powershell
