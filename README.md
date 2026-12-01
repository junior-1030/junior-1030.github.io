# Portafolio · Isidro Moreno Díaz

Sitio estático hecho con Next.js y Tailwind CSS. Se publica gratis en GitHub Pages.

## Verlo en tu computadora

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Cambiar textos, proyectos o enlaces

Todo el contenido está en **`data/perfil.ts`**. No necesitas tocar nada más.

- **Agregar capturas:** copia las imágenes a la carpeta del proyecto: `public/proyectos/sigof/`,
  `stud-moreno/`, `erp-voz/`, `gymflow/` o `vision-ia/`. Aparecen solas en la galería.
  Para ponerles pie de foto y ordenarlas, agrégalas en `capturas` dentro de `data/perfil.ts`.
  Las copias sin editar están en `capturas-originales/`, que no se sube a GitHub.
- **Capturas protegidas:** para publicar otra pantalla, guárdala en
  `capturas-originales/listas/<proyecto>/`, agrégala a la lista de `scripts/proteger-capturas.ps1`
  y ejecuta `powershell -File scripts\proteger-capturas.ps1`. El script reemplaza lo que haya en
  `public/proyectos/` con versiones reducidas y con marca de agua; no copies ahí imágenes a mano.
- **Mostrar los botones "Ver código":** cuando tus repositorios sean públicos, cambia
  `reposPublicos` a `true`.
- **Actualizar tu CV:** reemplaza `public/Isidro_Moreno_CV.pdf` con el mismo nombre y ejecuta
  `powershell -ExecutionPolicy Bypass -File scripts\vista-cv.ps1` para actualizar la vista previa.

## Publicarlo en GitHub Pages

1. En GitHub crea un repositorio público llamado exactamente **`junior-1030.github.io`**.
2. Sube esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/junior-1030/junior-1030.github.io.git
   git push -u origin main
   ```
3. Antes del primer `git add`, crea la carpeta `.github\workflows\` y mueve ahí el archivo
   `MOVER-a-.github-workflows-deploy.yml` con el nombre `deploy.yml`.
4. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
5. Espera 1 o 2 minutos (pestaña **Actions**). Tu sitio queda en **https://junior-1030.github.io**

Si usas otro nombre de repositorio, abre `next.config.ts` y activa `basePath` con ese nombre.

## Antes de publicar

- Nunca subas archivos `.env` ni contraseñas. El `.gitignore` ya los excluye.
- Revisa que cada captura no muestre datos reales de personas (nombres, teléfonos, domicilios).
