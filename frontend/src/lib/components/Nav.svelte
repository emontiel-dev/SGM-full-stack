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
        /* box-shadow: 0 0 5px rgba(0, 0, 0, 0.1); */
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
