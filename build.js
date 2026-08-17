const ejs = require('ejs');
const fs = require('fs');
const path = require('path');

const DIST_DIR = path.join(__dirname, 'dist');
const PUBLIC_DIR = path.join(__dirname, 'public');

// 1. Renderizar el index.ejs a HTML estático
ejs.renderFile(
    path.join(__dirname, 'views', 'index.ejs'),
    {},
    (err, html) => {
        if (err) throw err;

        // Crear carpeta dist
        if (!fs.existsSync(DIST_DIR)) {
            fs.mkdirSync(DIST_DIR, { recursive: true });
        }

        // Guardar index.html
        fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html);
        console.log('✅ index.html generado en dist/');

        // 2. Copiar archivos estáticos (CSS, JS, imágenes)
        function copyRecursive(src, dest) {
            if (!fs.existsSync(dest)) {
                fs.mkdirSync(dest, { recursive: true });
            }
            const entries = fs.readdirSync(src, { withFileTypes: true });
            for (let entry of entries) {
                const srcPath = path.join(src, entry.name);
                const destPath = path.join(dest, entry.name);
                if (entry.isDirectory()) {
                    copyRecursive(srcPath, destPath);
                } else {
                    fs.copyFileSync(srcPath, destPath);
                }
            }
        }

        copyRecursive(PUBLIC_DIR, DIST_DIR);
        console.log('✅ Archivos estáticos (CSS, JS, imágenes) copiados a dist/');
        console.log('🎉 Build completado. Apunta Capacitor a la carpeta "dist".');
    }
);