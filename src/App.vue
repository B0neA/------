<script setup>




import { RouterLink, RouterView } from 'vue-router';
import HelloWorld from './components/HelloWorld.vue';
import HeaderComponent from './components/HeaderComponent.vue';
</script>

<template>
  <HeaderComponent />
  <RouterView />
  <RouterLink />
</template>



<style>



* {
  margin: 0;
  padding: 0;
  
}

:where(a){
  text-decoration: none;
}

</style>
