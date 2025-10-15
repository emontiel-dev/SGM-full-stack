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
