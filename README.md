# ⚔️ DM Command Center

<img src="public/og-image.png" width="100%" alt="DM Command Center Banner" />

[![Deploy to VPS](https://img.shields.io/github/actions/workflow/status/JaviPaez7/dm-dashboard/deploy.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=Deploy%20to%20VPS)](https://github.com/JaviPaez7/dm-dashboard/actions/workflows/deploy.yml)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![PocketBase](https://img.shields.io/badge/PocketBase-B8DBE4?style=for-the-badge&logo=pocketbase&logoColor=black)](https://pocketbase.io/)

**DM Command Center** es la herramienta definitiva para Dungeon Masters de **D&D 5e**. Diseñada para simplificar la gestión de partidas, permitiéndote centrarte en la narrativa mientras la aplicación se encarga de la mecánica del juego.

🚀 **[Probar la aplicación en vivo](https://dm-dashboard.javistudio.dev/)** · Se puede entrar como invitado, sin cuenta.

---

## ✨ Características Legendarias

### 🔴 Combat Tracker de Alto Rendimiento
*   **Gestión de Turnos Pro:** Ordenación automática de iniciativa y seguimiento de rondas.
*   **Vida y Salvaciones:** Control dinámico de HP y Death Saves integradas para PJs.
*   **Sistema de Estados (FX):** Aplica condiciones visuales (Cegado, Envenenado, etc.) con acceso rápido a sus reglas.
*   **Auto-Foco:** La interfaz sigue automáticamente al combatiente activo.

### ☁️ Cuentas y Sincronización (PocketBase)
*   **Una cuenta, los mismos datos en todos tus dispositivos:** combate en curso, **Party**, **Notas**, encuentros guardados, preferencias, monstruos y sonidos personalizados se guardan en PocketBase asociados a tu cuenta.
*   **Login** con email y contraseña o con Google, con recuperación de contraseña.
*   **Vista de Jugador en Tiempo Real:** Comparte un enlace para que tus jugadores vean el orden de iniciativa y el estado del combate en sus propios dispositivos (suscripción en tiempo real a `encounters_live`).

### 🐉 Bestiario & Grimorio Integrado
*   **Búsqueda Instantánea:** Encuentra cualquier monstruo o hechizo oficial de la SRD en milisegundos.
*   **Importación en un Clic:** Añade criaturas directamente al combate con sus estadísticas (HP, AC e Iniciativa) calculadas automáticamente.

### 🎲 Dados del Destino (Epic Roll)
*   **Torre de Dados:** Sistema de tiradas con historial.
*   **Efectos Críticos:** Animaciones especiales y pulsos visuales para los **20 Naturales** y los pifias.

### 🎵 Soundboard Ambiental
*   **Atmósferas en Bucle:** Música de taberna, bosques oscuros y combate épico, con fundidos de volumen.
*   **Efectos de Sonido:** Rugidos, hechizos y momentos de tensión al alcance de un botón.

### 📜 Herramientas de Gestión
*   **Party Manager:** Guarda las fichas de tus jugadores para cargarlos en cualquier combate.
*   **Gestor de Encuentros:** Crea encuentros previos y lánzalos a la batalla con un solo botón.
*   **Bloc de Notas:** Bloc con autoguardado para no olvidar nombres improvisados o deudas de oro.

---

## 🛠️ Stack Tecnológico

*   **Frontend:** [React.js](https://reactjs.org/) con Hooks y Context API.
*   **Estilos:** [Tailwind CSS](https://tailwindcss.com/) con una estética Dark Fantasy.
*   **Build:** [Vite](https://vitejs.dev/) + PWA (`vite-plugin-pwa`).
*   **Backend & Auth:** [PocketBase](https://pocketbase.io/) autoalojado en una VPS (`https://api-dm.javistudio.dev`), configurado en `src/lib/pb.js`.
*   **Despliegue:** GitHub Actions + rsync a una VPS.
*   **Datos:** SRD de D&D 5e y bestiario/grimorio incluidos en `src/data`.

---

## 🧑‍💻 Desarrollo local

```bash
npm install
npm run dev      # servidor de desarrollo
npm run lint     # ESLint
npm run build    # build de producción en dist/
```

La app apunta por defecto a la API de producción (`src/lib/pb.js`). Para usar otra instancia de PocketBase, cambia la URL ahí.

---

## 🚀 Despliegue

Cada push a `main` ejecuta el workflow [`Deploy to VPS`](.github/workflows/deploy.yml), que:

1.  Instala dependencias y hace `npm run build` (Node 22).
2.  Sube `dist/` a la VPS con `rsync --delete` por SSH.

También se puede lanzar a mano desde la pestaña *Actions* (`workflow_dispatch`).

Secrets necesarios en el repositorio: `VPS_SSH_KEY`, `VPS_HOST`, `VPS_USER` y `DEPLOY_PATH`.

El backend (PocketBase) se gestiona directamente en la VPS y **no** se despliega con este workflow.

---

## 📸 Vista de la Forja
![Preview](src/assets/preview.png)

---

## 👤 Autor

*   **Javier Paez** - [JaviPaez7](https://github.com/JaviPaez7)

---

> ¿Te gusta el proyecto? ¡Una ⭐️ en el repo me ayuda a seguir forjando herramientas para el gremio!