import fs from 'fs';
import path from 'path';

const distDir = path.resolve('./dist');
const htmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(htmlPath)) {
  console.error(`Error: ${htmlPath} does not exist. Run build first.`);
  process.exit(1);
}

// Read built HTML
let html = fs.readFileSync(htmlPath, 'utf8');

// Find all CSS links and inline them safely
const cssRegex = /<link\s+[^>]*href=["']([^"']+\.css)["'][^>]*>/g;
html = html.replace(cssRegex, (match, cssRelativePath) => {
  // Normalize path by stripping starting slash
  const cleanPath = cssRelativePath.startsWith('/') ? cssRelativePath.slice(1) : cssRelativePath;
  const cssFullPath = path.join(distDir, cleanPath);
  console.log(`Inlining CSS: ${cssFullPath}`);
  
  if (fs.existsSync(cssFullPath)) {
    const cssContent = fs.readFileSync(cssFullPath, 'utf8');
    return `<style>${cssContent}</style>`;
  } else {
    console.warn(`Warning: CSS file not found at ${cssFullPath}`);
    return match;
  }
});

// Find all module scripts and inline them safely
const jsRegex = /<script\s+[^>]*src=["']([^"']+\.js)["'][^>]*><\/script>/g;
html = html.replace(jsRegex, (match, jsRelativePath) => {
  const cleanPath = jsRelativePath.startsWith('/') ? jsRelativePath.slice(1) : jsRelativePath;
  const jsFullPath = path.join(distDir, cleanPath);
  console.log(`Inlining JS: ${jsFullPath}`);
  
  if (fs.existsSync(jsFullPath)) {
    const jsContent = fs.readFileSync(jsFullPath, 'utf8');
    return `<script type="module">${jsContent}</script>`;
  } else {
    console.warn(`Warning: JS file not found at ${jsFullPath}`);
    return match;
  }
});

// Remove Vite modulepreload links which might cause warnings in file:// mode
html = html.replace(/<link\s+rel=["']modulepreload["'][^>]*>/g, '');

const outputPath = path.join(distDir, 'index_inline.html');
fs.writeFileSync(outputPath, html, 'utf8');
console.log(`Successfully created self-contained HTML file at: ${outputPath}`);
