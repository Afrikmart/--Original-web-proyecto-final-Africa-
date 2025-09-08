# África Shop Plus (React + Vite)

Catálogo interactivo con:
- Login / Registro (demo, localStorage)
- Carrito lateral 🛒 (agregar, eliminar, +/- cantidad, subtotal)
- Wishlist ❤️
- Filtros por categoría y búsqueda 🔍
- Reseñas con estrellas ⭐⭐⭐⭐⭐
- Rutas protegidas (Dashboard) 🔐
- Validaciones con **Zod**
- Optimizaciones con **useMemo** en listados y estadísticas
- Listo para desplegar en **Vercel**

## Scripts
```bash
npm install
npm run dev     # desarrollo
npm run build   # producción
npm run preview # vista previa de build
```

## Estructura
- `src/context`: Auth, Cart, Products
- `src/pages`: Home, Product, Login, Register, Dashboard, NotFound
- `src/components`: ProductCard, CartDrawer, RatingStars, ProtectedRoute
- `src/data/products.json`: catálogo de prueba

## Cómo usar el ZIP
1. Descomprime el archivo `catalogo-africa-final.zip`.
   - Windows: clic derecho → `Extraer todo...`
   - macOS: doble clic
   - Linux: `unzip catalogo-africa-final.zip`
2. Entra a la carpeta y ejecuta:
   ```bash
   npm install
   npm run dev
   ```

## Subir a tu GitHub
```bash
git init
git branch -M main
git add .
git commit -m "Proyecto final África Shop Plus - base funcional"
git remote add origin https://github.com/Afrikmart/-1-web-proyecto-final-Africa-.git
git push -u origin main
```

## Desplegar en Vercel
1. Crea cuenta en Vercel y **New Project**.
2. Importa tu repo de GitHub.
3. Framework: **Vite**. Build: `npm run build`. Output: `dist/`.
4. Deploy.

---

### Mapeo con tus lecciones
- **Lección 1–2**: Repo + Vite, README y .gitignore (Vite lo genera al instalar).
- **Lección 3**: Comunicación front/back: aquí usamos datos locales (`products.json`). Puedes cambiar a una API pública si lo piden.
- **Lección 4**: **Rutas protegidas** (Dashboard).
- **Lección 5**: **Zod** para formularios + manejo de errores.
- **Lección 6–7**: **useMemo** para filtros y estadísticas.
- **Lección 8 (final)**: Listo para GitHub y **Vercel**.

### Notas
- Autenticación **demo** (sin backend). Si necesitas JWT real, podemos agregar un backend Express o Firebase.
- Las imágenes se cargan de Unsplash (dominio libre de hotlink para demos).

¡Éxitos en tu desgraduación! 🎉
