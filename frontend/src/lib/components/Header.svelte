<script>
    import { page } from '$app/stores';
    // 1. Importamos la misma estructura de navegación que usa el Nav.
    import { navStructure } from '$lib/navigation.js';

    // 2. Lógica reactiva mejorada para encontrar el título.
    $: pageTitle = (() => {
        const currentPath = $page.url.pathname;

        // Primero, buscamos en los items principales.
        let foundItem = navStructure.find(item => item.path === currentPath);

        // Si no se encuentra, buscamos dentro de los subItems.
        if (!foundItem) {
            for (const item of navStructure) {
                if (item.subItems) {
                    foundItem = item.subItems.find(subItem => subItem.path === currentPath);
                    if (foundItem) break; // Salimos del bucle si lo encontramos.
                }
            }
        }
        
        // 3. Devolvemos el label del item encontrado, o un texto por defecto.
        return foundItem ? foundItem.label : '';
    })();
</script>

<header class="header-app">
    <img
        src="/icons/logo_128x128.webp"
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
        font-size: 1.4em;
        flex-grow: 1;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .header-app #page-title {
        color: var(--amarillo-polleria);
        font-size: 1.1em;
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
            padding: var(--espacio-xs);
        }

        .header-app .logo,
        .header-app .nombre-empresa {
            display: none;
        }

        .header-app #page-title {
            flex: 0 1 auto;
            padding: 0;
            max-width: 100%;
        }
    }
</style>
