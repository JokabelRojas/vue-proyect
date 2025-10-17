
<script setup lang="ts">
import Card from './components/Card.vue';
import { useCard } from './composable/userCard';

const{productos,incrementar,decrementar} = useCard()
</script>

<template>
  <h1>Productos</h1>
  <!--:nombre -> v-bind:nombre -> envia atributos a otro componente -->
  <!--@incrementar -> v-on:incrementar -> envia eventos a otro componente -->

  <Card
  v-for="producto in productos"
  :nombre="producto.nombre"
  :cantidad="producto.cantidad"
  :color="producto.color"
  :marca="producto.marca"
  @incrementar="incrementar(producto.id)"
  @decrementar="decrementar(producto.id)"
  />

</template>

<style scoped>


</style>
