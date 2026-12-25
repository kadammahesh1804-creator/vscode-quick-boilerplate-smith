'use strict';

const vscode = require('vscode');
const path = require('path');

const TEMPLATES = [
  {
    id: 'html5-tailwind',
    label: '$(file-code) HTML5 + Tailwind Starter (Dark Mode Ready)',
    description: 'Accessible semantic starter with CDN Tailwind & theme toggle',
    code: `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Title</title>
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('theme');
        if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
          document.documentElement.classList.add('dark');
        }
      } catch (e) {}
    })();
  </script>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>tailwind.config = { darkMode: 'class' };</script>
</head>
<body class="bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 antialiased min-h-screen flex flex-col">
  <header class="border-b border-neutral-200 dark:border-neutral-800">
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <a href="#" class="font-semibold tracking-tight">Brand</a>
      <button id="themeToggle" type="button" class="px-3 py-1.5 text-xs border border-neutral-300 dark:border-neutral-700 rounded">
        Toggle Theme
      </button>
    </div>
  </header>

  <main class="flex-1 max-w-6xl mx-auto px-4 py-16">
    <h1 class="text-4xl font-bold tracking-tight">Hello, world.</h1>
    <p class="mt-3 text-neutral-600 dark:text-neutral-400">Zero-build starter powered by HTML5, Tailwind CSS, and Vanilla JS.</p>
  </main>

  <footer class="border-t border-neutral-200 dark:border-neutral-800 py-6 text-center text-xs text-neutral-500">
    Built with HTML5 + Tailwind CSS + Vanilla JS
  </footer>

  <script>
    document.getElementById('themeToggle').addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
    });
  </script>
</body>
</html>
`
  },
  {
    id: 'accessible-modal',
    label: '$(window) Accessible Modal / Dialog',
    description: 'role="dialog" modal with backdrop & Escape key support',
    code: `<div id="modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
  <div id="modalBackdrop" class="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm"></div>
  <div class="relative z-10 w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 shadow-xl">
    <div class="flex items-center justify-between">
      <h2 id="modalTitle" class="text-lg font-semibold">Dialog Title</h2>
      <button id="closeModal" type="button" aria-label="Close dialog" class="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white">&times;</button>
    </div>
    <p class="mt-3 text-sm text-neutral-600 dark:text-neutral-400">Dialog body content goes here.</p>
    <div class="mt-6 flex justify-end gap-2">
      <button id="cancelModal" type="button" class="px-4 py-2 text-sm border border-neutral-300 dark:border-neutral-700 rounded">Cancel</button>
      <button type="button" class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded">Confirm</button>
    </div>
  </div>
</div>
`
  },
  {
    id: 'responsive-navbar',
    label: '$(layout-panel-top) Responsive Sticky Navbar',
    description: 'Mobile-first header with accessible hamburger toggle',
    code: `<header class="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
    <a href="#" class="font-semibold tracking-tight">Brand</a>
    <nav aria-label="Primary" class="hidden md:flex items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400">
      <a href="#features" class="hover:text-neutral-900 dark:hover:text-white">Features</a>
      <a href="#pricing" class="hover:text-neutral-900 dark:hover:text-white">Pricing</a>
      <a href="#contact" class="px-4 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700">Get Started</a>
    </nav>
    <button id="navToggle" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Toggle menu" class="md:hidden px-2.5 py-1.5 border border-neutral-300 dark:border-neutral-700 rounded text-sm">
      Menu
    </button>
  </div>
  <nav id="mobileMenu" aria-label="Mobile" class="hidden md:hidden border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 space-y-2 text-sm">
    <a href="#features" class="block py-1">Features</a>
    <a href="#pricing" class="block py-1">Pricing</a>
    <a href="#contact" class="block py-1 font-medium text-blue-600">Get Started</a>
  </nav>
</header>
`
  },
  {
    id: 'fetch-helper',
    label: '$(cloud-download) Safe Async Fetch JSON Helper',
    description: 'Timeout-aware fetch() wrapper with clean error handling',
    code: `async function fetchJson(url, { timeoutMs = 8000, ...options } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
`
  },
  {
    id: 'localstorage-helper',
    label: '$(database) Safe localStorage JSON Wrapper',
    description: 'Try/catch safe get/set helpers for browser state persistence',
    code: `function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    return false;
  }
}
`
  }
];

function buildReadmeContent(projectName) {
  return `# ${projectName}

Short one-sentence description of the problem this project solves.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-16A34A?style=flat-square)

## Features

- Feature one
- Feature two
- Feature three

## Getting Started

1. Clone this repository.
2. Open the project folder in your editor.
3. Launch or preview locally.

## License

MIT
`;
}

async function insertIntoEditor(code) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    const doc = await vscode.workspace.openTextDocument({ content: code, language: 'html' });
    await vscode.window.showTextDocument(doc);
    return;
  }
  await editor.edit((builder) => {
    builder.insert(editor.selection.active, code);
  });
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('boilerplateSmith.pickTemplate', async () => {
      const choice = await vscode.window.showQuickPick(TEMPLATES, {
        placeHolder: 'Choose a zero-build template to insert',
        matchOnDescription: true
      });
      if (!choice) return;
      await insertIntoEditor(choice.code);
    }),

    vscode.commands.registerCommand('boilerplateSmith.insertHtmlTailwind', async () => {
      await insertIntoEditor(TEMPLATES[0].code);
    }),

    vscode.commands.registerCommand('boilerplateSmith.createReadme', async () => {
      const folders = vscode.workspace.workspaceFolders;
      if (!folders || folders.length === 0) {
        vscode.window.showWarningMessage('Open a workspace folder first to generate README.md.');
        return;
      }
      const root = folders[0].uri;
      const targetUri = vscode.Uri.file(path.join(root.fsPath, 'README.md'));
      const content = Buffer.from(buildReadmeContent(path.basename(root.fsPath)), 'utf8');
      try {
        await vscode.workspace.fs.stat(targetUri);
        const answer = await vscode.window.showWarningMessage(
          'README.md already exists. Overwrite it?',
          'Overwrite',
          'Cancel'
        );
        if (answer !== 'Overwrite') return;
      } catch (e) {
        // File does not exist yet — safe to create
      }
      await vscode.workspace.fs.writeFile(targetUri, content);
      const doc = await vscode.workspace.openTextDocument(targetUri);
      await vscode.window.showTextDocument(doc);
      vscode.window.showInformationMessage('Boilerplate Smith: Generated README.md.');
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
