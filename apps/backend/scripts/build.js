const fs = require('fs');
const path = require('path');
const babel = require('C:/Users/naras/.gemini/antigravity/scratch/farmconnect/mobile-android/node_modules/@babel/core');

const SRC_DIR = path.resolve(__dirname, '../src');
const DIST_DIR = path.resolve(__dirname, '../dist');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else if (file.endsWith('.ts') || file.endsWith('.js')) {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

console.log('[Build] Compiling backend TypeScript files...');
const files = getAllFiles(SRC_DIR);

files.forEach((file) => {
  const relativePath = path.relative(SRC_DIR, file);
  const targetPath = path.join(DIST_DIR, relativePath.replace(/\.ts$/, '.js'));

  const targetDir = path.dirname(targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const content = fs.readFileSync(file, 'utf-8');

  // Relative path to root e-ayurvedic-ai-doctor from target file
  const depth = relativePath.split(path.sep).length - 1;
  const backToRoot = '../'.repeat(depth + 3);

  const transformedContent = content
    .replace(/@e-ayurveda\/types/g, `${backToRoot}packages/types`)
    .replace(/@e-ayurveda\/shared/g, `${backToRoot}packages/shared`)
    .replace(/@e-ayurveda\/validation/g, `${backToRoot}packages/validation`);

  const result = babel.transformSync(transformedContent, {
    presets: [
      'C:/Users/naras/.gemini/antigravity/scratch/farmconnect/mobile-android/node_modules/@babel/preset-typescript',
      [
        'C:/Users/naras/.gemini/antigravity/scratch/farmconnect/mobile-android/node_modules/@babel/preset-env',
        { targets: { node: 'current' } },
      ],
    ],
    filename: file,
  });

  fs.writeFileSync(targetPath, result.code, 'utf-8');
});

console.log(`[Build] Successfully compiled ${files.length} files to /dist.`);
