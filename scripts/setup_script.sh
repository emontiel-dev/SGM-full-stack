#!/bin/bash

# Este script ejecuta el Paso 1 y Paso 2 para configurar la estructura base de SvelteKit.

# ----------------------------------------
# Configuración y Manejo de Errores
# ----------------------------------------

# Salir inmediatamente si un comando falla.
set -e

BASE_DIR="frontend/src"
STYLES_DIR="$BASE_DIR/lib/styles"
COMPONENTS_DIR="$BASE_DIR/lib/components"
LAYOUT_FILE="$BASE_DIR/routes/+layout.svelte"

log_success() {
    echo -e "\033[32m[ÉXITO]\033[0m $1"
}

log_info() {
    echo -e "\033[34m[INFO]\033[0m $1"
}

# ----------------------------------------
# PASO 1: Estructura de Archivos y Estilos Globales
# ----------------------------------------

log_info "Iniciando Paso 1: Creación de estructura de estilos..."

# 1. Creación de la Estructura de Carpetas
mkdir -p "$STYLES_DIR"
log_success "Carpeta de estilos creada: $STYLES_DIR"

# 2. Creación del Archivo de Variables (_variables.css)
cat > "$STYLES_DIR/_variables.css" << 'EOF_VARIABLES'
:root {
    /* Colores Primarios y Neutros */
    --blanco: #ffffff;
    --negro: #1c1c1e;
    --gris: #f2f2f7;
    --cafe: #6f4c3e;
    --cafe-oscuro: #5b3e32;
    --cafe-polleria: #5b3e32;
    --amarillo-polleria: #ffc107;
    --gris-texto-secundario: #8a8a8e;
    --anaranjado: #fb9b00;
    --rojo: #fb1100;

    /* Sombras */
    --color-sombra: rgba(0, 0, 0, 0.1);
    --sombra-s: 0px 0px 4px var(--color-sombra);

    /* Radios de borde */
    --radio-borde-l: 1rem;
    --radio-borde-pill: 50rem;

    /* Espaciado y Tamaño (rem) */
    --espacio-xxs: 0.25rem;
    --espacio-xs: 0.5rem;
    --espacio-s: 0.75rem;
    --espacio-m: 1rem;
    --tamano-s: 0.75rem;
    --tamano-m: 1rem;
    --tamano-l: 1.5rem;
    --tamano-xl: 2rem;
    --tamano-xxxll: 4.5rem;
    --tamano-xxxlll: 5rem;

    /* Transiciones */
    --transicion-rapida: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);

    /* Fuentes */
    --fuente-principal: "National Park", sans-serif;
    --fuente-secundaria: "Sofia Sans Condensed", sans-serif;
    --icono: "Material Symbols Rounded";
}
EOF_VARIABLES
log_success "Archivo creado: $_variables.css"

# 3. Creación del Archivo de Estilos Globales (app.css)
cat > "$STYLES_DIR/app.css" << 'EOF_APP_CSS'
@import './_variables.css';

/* ============================ */
/* Globales y Reseteo (base.scss) */
/* ============================ */
*,
*::before,
*::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: var(--fuente-principal);
    background-color: var(--blanco);
    color: var(--negro);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow: hidden;
    display: flex;
    flex-flow: column nowrap;
    height: 100dvh;
}

h1,
h2,
h3,
h4,
h5,
h6 {
    font-family: var(--fuente-principal);
    color: var(--cafe-oscuro);
    font-weight: 600;
    margin: 0;
    line-height: 1.1;
}

a {
    text-decoration: none;
    color: inherit;
    transition: color var(--transicion-rapida);
}

span {
    margin: 0;
    padding: 0;
    display: block;
}

.material-symbols-rounded {
    font-family: var(--icono);
    display: block;
}

img {
    display: block;
    max-width: 100%;
    max-height: 100%;
}

/* Main Container */
.main {
    flex: 1;
    padding: var(--espacio-m);
    display: flex;
    flex-flow: column wrap;
    transition: opacity 0.3s ease-in-out;
    overflow-y: auto; /* Permitir scroll en portrait */
}

.main.fade-out {
    opacity: 0;
}

/* ============================ */
/* Loader (loader.scss) */
/* ============================ */
.loader {
    position: fixed;
    left: 50%;
    top: 50%;
    width: 50px;
    height: 50px;
    border: 5px solid #f3f3f3;
    border-top: 5px solid var(--cafe);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    animation: spin 1s linear infinite;
    z-index: 2000;
}

@keyframes spin {
    0% {
        transform: translate(-50%, -50%) rotate(0deg);
    }
    100% {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

/* ============================ */
/* Media Query para Landscape   */
/* ---------------------------- */
@media (orientation: landscape) {
    body {
        height: 100dvh;
        flex-flow: column wrap;
        overflow-y: hidden;
    }

    .main {
        flex: 1 1 auto;
        height: 100vh;
        width: 88%; 
        order: 1;
        overflow-y: auto;
        background-color: var(--blanco);
        padding-left: var(--espacio-m);
    }
}
EOF_APP_CSS
log_success "Archivo creado: app.css"

log_info "Paso 1 completado. Estilos globales listos."
echo "----------------------------------------"

# ----------------------------------------
# PASO 2: Layout Principal y Componentes con Estilos Encapsulados
# ----------------------------------------

log_info "Iniciando Paso 2: Creación de componentes Svelte y layout..."

# 1. Creación de la Carpeta de Componentes
mkdir -p "$COMPONENTS_DIR"
log_success "Carpeta de componentes creada: $COMPONENTS_DIR"

# 2. Creación del Componente Header.svelte
cat > "$COMPONENTS_DIR/Header.svelte" << 'EOF_HEADER'
<script>
    // En un paso futuro, aquí pondremos la lógica para actualizar el título dinámicamente.
</script>

<header class="header-app">
    <img
        src="https://raw.githubusercontent.com/emontiel-dev/Single-Page-v0.2/refs/heads/main/src/assets/icons/logo.png"
        alt="logo de Polleria Montiel"
        class="logo"
    />
    <h1 class="nombre-empresa">Polleria Montiel</h1>
    <h2 id="page-title"></h2>
</header>

<style>
    .header-app {
        flex-shrink: 0;
        width: 100%;
        display: flex;
        flex-flow: row nowrap;
        align-items: center;
        justify-content: space-between;
        height: var(--tamano-xl);
        gap: var(--espacio-xs);
        padding: var(--espacio-xxs) var(--espacio-s);
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.08);
        border-bottom: none;
    }

    .header-app .logo {
        max-height: 100%;
        max-width: 100%;
        flex-shrink: 0;
    }

    .header-app .nombre-empresa {
        color: var(--cafe-oscuro);
        font-size: clamp(4dvw, 5dvw, 1.2rem);
        flex-grow: 1;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .header-app #page-title {
        color: var(--amarillo-polleria);
        font-size: 1em;
        font-weight: 500;
        flex-shrink: 0;
        max-width: 30%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: right;
    }

    /* Media Query específica para el Header en Landscape */
    @media (orientation: landscape) {
        .header-app {
            box-shadow: none;
            width: 12%;
            flex-shrink: 0;
            display: flex;
            order: 2;
            flex: 0 1 auto;
            height: auto;
            flex-direction: column;
            border-radius: 0;
            margin: 0;
            align-items: left;
            text-align: left;
        }

        .header-app .logo,
        .header-app .nombre-empresa {
            display: none;
        }

        .header-app #page-title {
            flex: 1;
            padding: 0;
            max-width: 100%;
            font-size: 0.8em;
        }
    }
</style>
EOF_HEADER
log_success "Componente creado: Header.svelte"


# 3. Creación del Componente Nav.svelte
cat > "$COMPONENTS_DIR/Nav.svelte" << 'EOF_NAV'
<script>
    // En un paso futuro, aquí pondremos la lógica para marcar el enlace activo.
</script>

<nav class="nav-app">
    <a href="/" class="nav-item">
        <span class="material-symbols-rounded">home</span>
        <span class="nav-label">Inicio</span>
    </a>
    <a href="/inventario" class="nav-item">
        <span class="material-symbols-rounded">cards</span>
        <span class="nav-label">Inventario</span>
    </a>
    <a href="/venta" class="nav-item">
        <span class="material-symbols-rounded">local_mall</span>
        <span class="nav-label">Venta</span>
    </a>
    <a href="/pedidos" class="nav-item">
        <span class="material-symbols-rounded">autopause</span>
        <span class="nav-label">Pedidos</span>
    </a>
    <a href="/items-tablajero" class="nav-item">
        <span class="material-symbols-rounded">checklist</span>
        <span class="nav-label">Items</span>
    </a>
    <a href="/historial" class="nav-item">
        <span class="material-symbols-rounded">order_approve</span>
        <span class="nav-label">Historial</span>
    </a>
    <a href="/clientes" class="nav-item">
        <span class="material-symbols-rounded">patient_list</span>
        <span class="nav-label">Clientes</span>
    </a>
    <a href="/trabajadores" class="nav-item">
        <span class="material-symbols-rounded">person_play</span>
        <span class="nav-label">Trabajadores</span>
    </a>
    <a href="/caja" class="nav-item">
        <span class="material-symbols-rounded">local_atm</span>
        <span class="nav-label">Caja</span>
    </a>
</nav>

<style>
    .nav-app {
        flex: 0 0 auto;
        height: var(--tamano-xxxlll);
        padding: var(--espacio-xs) var(--espacio-m);
        display: flex;
        align-items: center;
        gap: var(--espacio-m);
        justify-content: flex-start;
        overflow-x: auto;
        overflow-y: hidden;
        -webkit-overflow-scrolling: touch;
        box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
    }
    
    .nav-app::-webkit-scrollbar {
        display: none;
    }
    
    .nav-app::-webkit-scrollbar {
        height: 4px;
        background-color: transparent;
    }

    .nav-app::-webkit-scrollbar-thumb {
        background-color: var(--gris-texto-secundario);
        border-radius: 2px;
    }

    .nav-app .nav-item {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--espacio-xxs);
        padding: var(--espacio-xs);
        width: var(--tamano-xxxll);
        height: 100%;
        overflow: hidden;
        color: var(--gris-texto-secundario);
        transition: var(--transicion-rapida);
        flex-shrink: 0;
    }

    .nav-app .nav-label {
        display: block;
        width: 100%;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-align: center;
        font-size: var(--tamano-s);
        transition: color 0.15s ease-in-out;
    }

    .nav-app .nav-item.active-link {
        transform: translateY(-4px);
        box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.15);
        background-color: var(--blanco);
        border-radius: var(--radio-borde-l);
        color: var(--amarillo-polleria);
    }

    /* Media Query específica para el Nav en Landscape */
    @media (orientation: landscape) {
        .nav-app {
            box-shadow: none;
            width: 12%;
            flex-shrink: 0;
            order: 3;
            flex: 1;
            height: auto;
            flex-flow: column nowrap;
            padding-top: var(--espacio-m);
            overflow-y: auto;
            overflow-x: hidden;
            gap: 0.8em;
        }

        .nav-app .nav-item {
            width: 100%;
            height: var(--tamano-xxxll);
            flex-shrink: 0;
        }

        .nav-app .nav-item .nav-label {
            display: none;
        }
    }
</style>
EOF_NAV
log_success "Componente creado: Nav.svelte"

# 4. Ensamblaje del Layout Principal (+layout.svelte)
cat > "$LAYOUT_FILE" << 'EOF_LAYOUT'
<script>
  // 1. Importa los estilos globales para que se apliquen en toda la app.
  import '$lib/styles/app.css';

  // 2. Importa los componentes que acabamos de crear.
  import Header from '$lib/components/Header.svelte';
  import Nav from '$lib/components/Nav.svelte';
</script>

<!-- Google Fonts y Material Symbols: Las añadimos aquí directamente -->
<svelte:head>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=National+Park:wght@200..800&family=Sofia+Sans+Condensed:ital,wght@0,1..1000;1,1..1000&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
</svelte:head>

<div class="app-container">
    <Header />

    <main class="main">
        <!-- El <slot /> es el corazón de los layouts de SvelteKit. -->
        <!-- Aquí es donde el contenido de cada página (ej: /inventario) se renderizará. -->
        <slot />
    </main>

    <Nav />
</div>

<div class="loader" hidden></div>

<style>
    /* Estilos para el contenedor principal de la app, si son necesarios.
       En este caso, body ya maneja el flex layout, pero es un buen
       lugar para reglas de alto nivel si las necesitas en el futuro. */
    .app-container {
        display: contents; /* Hace que el div no afecte el layout flex del body */
    }
</style>
EOF_LAYOUT
log_success "Archivo actualizado/creado: +layout.svelte"

log_info "Paso 2 completado. Estructura de layout finalizada."
echo "----------------------------------------"
log_success "¡Configuración inicial completada con éxito! La aplicación base ya está ensamblada."
log_info "Puedes ejecutar 'npm run dev' en la carpeta frontend para ver el resultado."