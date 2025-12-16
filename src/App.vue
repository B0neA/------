<script setup>




import { RouterLink, RouterView } from 'vue-router';
import ProductsView from './views/ProductsView.vue';
import HeaderComponent from './components/HeaderComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
</script>

<template>
  <HeaderComponent />
    <main>
    <RouterView />
    <RouterLink />
    </main>
    

  <FooterComponent />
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
