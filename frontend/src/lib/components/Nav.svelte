<script>
    import { page } from '$app/stores';
    import { navStructure } from '$lib/navigation.js';

    // Lógica reactiva corregida y final.
    $: itemsToDisplay = (() => {
        const currentPath = $page.url.pathname;

        // 1. Buscamos el módulo activo que tenga subItems.
        //    Ahora la lógica funciona tanto para '/inventario' como para '/inventario/stock'.
        const activeModuleWithSubItems = navStructure.find(item => 
            item.subItems && currentPath.startsWith(item.path)
        );

        // 2. Decidimos qué conjunto de enlaces mostrar.
        if (activeModuleWithSubItems) {
            // CASO A: Estamos dentro de un módulo con submenú.
            // Creamos un array que contiene un botón "Volver" y los sub-items.
            return [
                // VERSIÓN REFINADA: Usa 'Volver' y el ícono de flecha.
                { path: '/', label: 'Volver', icon: 'arrow_back' },
                ...activeModuleWithSubItems.subItems
            ];
        } else {
            // CASO B: Estamos en el nivel superior.
            // Devolvemos la lista de módulos principales.
            return navStructure;
        }
    })();
</script>

<nav class="nav-app">
    <!-- Mantenemos el bloque {#key} para evitar el problema de reseteo del scroll -->
    {#key 'static-nav'}
        <!-- 4. Un ÚNICO bucle para renderizar los enlaces.
             Este bucle dibujará los items principales o los sub-items
             dependiendo de lo que nuestra lógica reactiva haya decidido. -->
        {#each itemsToDisplay as item}
            <a href={item.path} class="nav-item" class:active-link={$page.url.pathname === item.path}>
                <span class="material-symbols-rounded">{item.icon}</span>
                <span class="nav-label">{item.label}</span>
            </a>
        {/each}
    {/key}
</nav>

<style>
    /* Los estilos no necesitan ningún cambio.
       Nuestra clase .nav-item se reutiliza para todo. */
    .nav-app {
        flex: 0 0 auto;
        height: var(--tamano-xxxlll);
        padding: 0 var(--espacio-m);
        display: flex;
        align-items: center;
        gap: var(--espacio-m);
        justify-content: flex-start;
        overflow-x: auto;
        overflow-y: hidden;
        -webkit-overflow-scrolling: touch;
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
        height: 80%;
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
