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
