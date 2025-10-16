// Este archivo es el mapa completo y la única fuente de verdad
// para la estructura de navegación de la aplicación.

export const navStructure = [
    { 
        path: '/', 
        label: 'Inicio', 
        icon: 'home' 
    },
    { 
        path: '/inventario', 
        label: 'Inventario', 
        icon: 'cards',
        // 'subItems' define la navegación de segundo nivel para este módulo.
        subItems: [
            { path: '/inventario/stock', label: 'Stock', icon: 'inventory_2' },
            { path: '/inventario/productos', label: 'Productos', icon: 'list_alt' },
            { path: '/inventario/nuevo', label: 'Añadir', icon: 'add_box' },
        ]
    },
    { 
        path: '/venta', 
        label: 'Venta', 
        icon: 'local_mall' 
    },
    { 
        path: '/pedidos', 
        label: 'Pedidos', 
        icon: 'autopause' 
    },
    { 
        path: '/items-tablajero', 
        label: 'Items', 
        icon: 'checklist' 
    },
    { 
        path: '/historial', 
        label: 'Historial', 
        icon: 'order_approve' 
    },
    { 
        path: '/clientes', 
        label: 'Clientes', 
        icon: 'patient_list' 
    },
    { 
        path: '/trabajadores', 
        label: 'Trabajadores', 
        icon: 'person_play' 
    },
    { 
        path: '/caja', 
        label: 'Caja', 
        icon: 'local_atm' 
    },
];
