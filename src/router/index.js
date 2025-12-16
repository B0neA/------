import { createRouter, createWebHistory } from 'vue-router'


import ProductPage from '@/views/ProductPage.vue'
import ProductsView from '@/views/ProductsView.vue'
import CartComponent from '@/components/CartComponent.vue'
import Checkout from '@/views/Checkout.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'products',
      component: ProductsView,
    },
    
    {
    path: '/product/:id',
    name: 'product',
    component: ProductPage,
    props: true
    },


    {

      path: '/check',
      name: 'check',
      component: Checkout,

    }

  

  ],
})

export default router
