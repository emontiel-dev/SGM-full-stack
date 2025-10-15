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
