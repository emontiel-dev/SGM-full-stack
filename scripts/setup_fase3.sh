#!/bin/bash

# Este script ejecuta el Paso 3 para configurar la reactividad de navegación en SvelteKit.

# ----------------------------------------
# Configuración y Manejo de Errores
# ----------------------------------------

# Salir inmediatamente si un comando falla.
set -e

BASE_DIR="frontend/src"
COMPONENTS_DIR="$BASE_DIR/lib/components"
ROUTES_DIR="$BASE_DIR/routes"
HEADER_FILE="$COMPONENTS_DIR/Header.svelte"
NAV_FILE="$COMPONENTS_DIR/Nav.svelte"
PAGE_FILE="$ROUTES_DIR/+page.svelte"

log_success() {
    echo -e "\033[32m[ÉXITO]\033[0m $1"
}

log_info() {
    echo -e "\033[34m[INFO]\033[0m $1"
}

# ----------------------------------------
# PASO 3.1: Actualización Dinámica del Título en Header.svelte
# ----------------------------------------

log_info "Iniciando Paso 3.1: Actualizando Header.svelte para reactividad..."

cat > "$HEADER_FILE" << 'EOF_HEADER'
<script>
    import { page } from '$app/stores';

    // Un mapa para asociar rutas con sus nombres legibles.
    const routeNames = {
        '/': 'Inicio',
        '/inventario': 'Inventario',
        '/venta': 'Venta',
        '/pedidos': 'Pedidos',
        '/items-tablajero': 'Items',
        '/historial': 'Historial',
        '/clientes': 'Clientes',
        '/trabajadores': 'Trabajadores',
        '/caja': 'Caja'
    };

    // $: es la magia de la reactividad en Svelte.
    // Esta línea se volverá a ejecutar AUTOMÁTICAMENTE cada vez que $page.url.pathname cambie.
    $: pageTitle = routeNames[$page.url.pathname] || 'Página no encontrada';
</script>

<header class="header-app">
    <img
        src="https://raw.githubusercontent.com/emontiel-dev/Single-Page-v0.2/refs/heads/main/src/assets/icons/logo.png"
        alt="logo de Polleria Montiel"
        class="logo"
    />
    <h1 class="nombre-empresa">Polleria Montiel</h1>

    <!-- Aquí vinculamos la variable pageTitle al contenido del h2 -->
    <h2 id="page-title">{pageTitle}</h2>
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
log_success "Archivo $HEADER_FILE actualizado."

# ----------------------------------------
# PASO 3.2: Resaltar el Enlace Activo en Nav.svelte
# ----------------------------------------

log_info "Iniciando Paso 3.2: Actualizando Nav.svelte para resaltar enlace activo..."

cat > "$NAV_FILE" << 'EOF_NAV'
<script>
    import { page } from '$app/stores';
</script>

<nav class="nav-app">
    <!-- La sintaxis class:nombre-clase={condición} añade o quita la clase
         automáticamente si la condición es verdadera o falsa. -->
    <a href="/" class="nav-item" class:active-link={$page.url.pathname === '/'}>
        <span class="material-symbols-rounded">home</span>
        <span class="nav-label">Inicio</span>
    </a>
    <a href="/inventario" class="nav-item" class:active-link={$page.url.pathname === '/inventario'}>
        <span class="material-symbols-rounded">cards</span>
        <span class="nav-label">Inventario</span>
    </a>
    <a href="/venta" class="nav-item" class:active-link={$page.url.pathname === '/venta'}>
        <span class="material-symbols-rounded">local_mall</span>
        <span class="nav-label">Venta</span>
    </a>
    <a href="/pedidos" class="nav-item" class:active-link={$page.url.pathname === '/pedidos'}>
        <span class="material-symbols-rounded">autopause</span>
        <span class="nav-label">Pedidos</span>
    </a>
    <a href="/items-tablajero" class="nav-item" class:active-link={$page.url.pathname === '/items-tablajero'}>
        <span class="material-symbols-rounded">checklist</span>
        <span class="nav-label">Items</span>
    </a>
    <a href="/historial" class="nav-item" class:active-link={$page.url.pathname === '/historial'}>
        <span class="material-symbols-rounded">order_approve</span>
        <span class="nav-label">Historial</span>
    </a>
    <a href="/clientes" class="nav-item" class:active-link={$page.url.pathname === '/clientes'}>
        <span class="material-symbols-rounded">patient_list</span>
        <span class="nav-label">Clientes</span>
    </a>
    <a href="/trabajadores" class="nav-item" class:active-link={$page.url.pathname === '/trabajadores'}>
        <span class="material-symbols-rounded">person_play</span>
        <span class="nav-label">Trabajadores</span>
    </a>
    <a href="/caja" class="nav-item" class:active-link={$page.url.pathname === '/caja'}>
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
log_success "Archivo $NAV_FILE actualizado. La navegación ahora es reactiva."

# ----------------------------------------
# PASO 3.3: Crear el Contenido de la Página de Inicio
# ----------------------------------------

log_info "Iniciando Paso 3.3: Creando el archivo $PAGE_FILE..."

# Aseguramos que la carpeta de rutas exista (debería existir, pero por robustez)
mkdir -p "$ROUTES_DIR"

cat > "$PAGE_FILE" << 'EOF_PAGE'
<svelte:head>
    <title>Polleria Montiel ~ Inicio</title>
</svelte:head>

<h2>Bienvenido al SIG de Polleria Montiel!</h2>
<p>Esta es la página de inicio. Aquí iría el dashboard principal.</p>

<style>
    h2 {
        color: var(--cafe);
        margin-bottom: var(--espacio-m);
    }
    p {
        color: var(--gris-texto-secundario);
    }
</style>
EOF_PAGE
log_success "Página de inicio $PAGE_FILE creada."

log_info "Paso 3 completado. La interfaz ahora es reactiva."
echo "----------------------------------------"