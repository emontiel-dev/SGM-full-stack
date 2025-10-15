#!/bin/bash

# Este script ejecuta el Paso 4, corrigiendo el scroll de la nav e implementando
# todas las páginas de rutas y la página de error personalizada.

# ----------------------------------------
# Configuración y Manejo de Errores
# ----------------------------------------

set -e

BASE_DIR="frontend/src"
COMPONENTS_DIR="$BASE_DIR/lib/components"
ROUTES_DIR="$BASE_DIR/routes"
NAV_FILE="$COMPONENTS_DIR/Nav.svelte"
ERROR_FILE="$ROUTES_DIR/+error.svelte"

log_success() {
    echo -e "\033[32m[ÉXITO]\033[0m $1"
}

log_info() {
    echo -e "\033[34m[INFO]\033[0m $1"
}

# ----------------------------------------
# PASO 4.1: CORRECCIÓN DEL SCROLL EN Nav.svelte (Bloque #key)
# ----------------------------------------

log_info "Iniciando Paso 4.1: Aplicando corrección de scroll a $NAV_FILE..."

cat > "$NAV_FILE" << 'EOF_NAV_FIXED'
<script>
    import { page } from '$app/stores';
</script>

<nav class="nav-app">
    {#key 'static-nav'}
        <!-- El bloque {#key 'static-nav'} asegura que la posición de scroll se preserve -->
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
    {/key}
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
EOF_NAV_FIXED
log_success "Archivo $NAV_FILE actualizado. La corrección de scroll está aplicada."

# ----------------------------------------
# PASO 4.2: Creación de la Página de Error Personalizada
# ----------------------------------------

log_info "Iniciando Paso 4.2: Creando $ERROR_FILE..."

cat > "$ERROR_FILE" << 'EOF_ERROR'
<script>
    import { page } from '$app/stores';
</script>

<svelte:head>
    <title>Polleria Montiel ~ Página no encontrada</title>
</svelte:head>

<section class="ntf-container">
    <h2 class="title">{$page.status}</h2>
    <p class="frase">¡Ups! Página no encontrada.</p>
    <p class="message">
        Parece que la página que estás buscando no existe o ha sido movida. No te
        preocupes, puedes volver a un lugar seguro.
    </p>
    <a href="/" class="a-btn">
        <span class="material-symbols-rounded">home</span>
        <span class="label">Volver a la página de inicio</span>
    </a>
</section>

<style>
    .ntf-container {
        flex: 1;
        display: flex;
        flex-flow: column wrap;
        align-items: center;
        text-align: center;
        justify-content: center;
        gap: var(--espacio-s);
    }

    .ntf-container .title {
        font-size: 6rem;
        color: var(--cafe-oscuro);
        line-height: 0.8;
    }

    .ntf-container .frase {
        font-size: var(--tamano-l);
        color: var(--cafe-polleria);
    }

    .ntf-container .message {
        color: var(--cafe-polleria);
        padding: 0 var(--espacio-m);
    }

    .ntf-container .a-btn {
        background-color: var(--blanco);
        color: var(--cafe);
        padding: var(--espacio-xs) var(--espacio-m);
        border-radius: var(--radio-borde-pill);
        box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
        font-weight: 600;
        text-align: left;
        display: inline-flex;
        align-items: center;
        gap: var(--espacio-s);
        max-width: 300px;
        width: 100%;
    }

    .ntf-container .a-btn span:nth-child(1) {
        flex: 0 0 auto;
        font-size: var(--tamano-xl);
        line-height: 1;
    }

    .ntf-container .a-btn span:nth-child(2) {
        flex: 1 1 auto;
        text-wrap: wrap;
        font-size: var(--tamano-m);
    }
</style>
EOF_ERROR
log_success "Página de error $ERROR_FILE creada exitosamente."

# ----------------------------------------
# PASO 4.3: Creación de las Páginas Restantes (Rutas)
# ----------------------------------------

log_info "Iniciando Paso 4.3: Creación de carpetas y archivos de página restantes..."

# Definición de las rutas y su contenido
ROUTES=(
    "inventario|Inventario|Gestión de Stock|Aquí se listarán los productos en stock."
    "venta|Venta|Terminal de Venta|Aquí se procesarán las ventas."
    "pedidos|Pedidos|Gestión de Pedidos|Aquí se administrarán los pedidos."
    "items-tablajero|Items Tablajero|Items para Tablajero|Aquí se definirá el despiece de la carne."
    "historial|Historial|Historial de Transacciones|Aquí se verán los registros pasados."
    "clientes|Clientes|Base de Datos de Clientes|Aquí se gestionarán los clientes y su información."
    "trabajadores|Trabajadores|Gestión de Personal|Aquí se listarán y administrarán los trabajadores."
    "caja|Caja|Corte de Caja|Aquí se hará el cierre y balance diario."
)

for ROUTE_DATA in "${ROUTES[@]}"; do
    IFS='|' read -r FOLDER TITLE H2_CONTENT P_CONTENT <<< "$ROUTE_DATA"

    # 1. Creación de la Carpeta de Ruta
    ROUTE_FOLDER="$ROUTES_DIR/$FOLDER"
    mkdir -p "$ROUTE_FOLDER"

    # 2. Creación del Archivo +page.svelte
    PAGE_FILE="$ROUTE_FOLDER/+page.svelte"

    cat > "$PAGE_FILE" << EOF_PAGE_CONTENT
<svelte:head>
    <title>Polleria Montiel ~ $TITLE</title>
</svelte:head>

<h2>$H2_CONTENT</h2>
<p>$P_CONTENT</p>

<style>
    h2 {
        color: var(--cafe);
        margin-bottom: var(--espacio-s);
    }
    p {
        color: var(--gris-texto-secundario);
    }
</style>
EOF_PAGE_CONTENT
    log_success "Ruta creada: /$FOLDER"
done

log_info "Paso 4 completado. ¡Todas las rutas de la aplicación han sido creadas!"
echo "----------------------------------------"