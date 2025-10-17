<template>

    <!--utilizar el if para verificar si tiene una cantidad menor a 1, si es asi no se muestra
    @click donde asigno un evento recibido o funcion 
    -->
    <div v-if="$props.cantidad>0">
    <h2>{{ nombre }}</h2>
    <h2>{{ cantidad }}</h2>
    <button @click="$emit('incrementar')">+</button>
    <button @click="$emit('decrementar')">-</button>
    <h2>{{ color }}</h2>
    <h2>{{ marca }}</h2>
    </div>

</template>

<script setup lang="ts">
//definimos que props recibe, y tambien declarando el tipo de dato
defineProps<{
    nombre:string;
    cantidad:number;
    color:string;
    marca:string
}>()
//definimos que eventos recibe, y tambien declarando el retorno del evento
defineEmits<{
    (event:'incrementar'):void;
    (event:'decrementar'):void;

}>()


</script>

<style scoped>

div{
    display: flex;
    gap: 10px;
    margin: 2px;
    align-items: center;
}
</style>