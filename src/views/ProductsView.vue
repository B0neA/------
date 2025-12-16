<template>
  <section class="page">
    <!-- Отображение продуктов -->
    <div :class="['grid', {list: !isGrid}]">
      <article 
        v-for="p in products" 
        :key="p.id" 
        class="card"
        @click="goToProduct(p.id)"
      >
        <img :src="p.img" :alt="p.title" loading="lazy"/>
        <h3>{{ p.title }}</h3>
        <p class="rating" aria-label="Рейтинг: {{ p.rating }}">
          ★ {{ p.rating }}
        </p>
      </article>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProductsView',
  data() {
    return {
      view: 'grid',
      products: []
    }
  },
  created() {
    this.loadProducts()
  },
  computed: {
    isGrid() { 
      return this.view === 'grid' 
    }
  },
  methods: {
   
    goToProduct(id) {
      this.$router.push({ 
        name: 'product', 
        params: { id } 
      })
    },
    loadProducts() {
    
      this.products = [
        { id: 1, title: 'KFC', rating: 4, img: kfcImg },
        { id: 2, title: 'Велопицца', rating: 5, img: velopizzaImg },
        { id: 3, title: 'Вкусно и точка', rating: 3, img: vitImg },
        { id: 4, title: 'На лаваше', rating: 4, img: naLavasheImg },
        { id: 5, title: 'Pizzaiolo', rating: 4, img: pizzaioloImg },
        { id: 6, title: 'Burger King', rating: 4, img: burgerKingImg   },
        { id: 7, title: 'Subway', rating: 4, img: subwayImg   },
        { id: 8, title: 'Starbucks', rating: 5, img: starbucksImg  },
        
        { id: 10, title: 'Теремок', rating: 4, img: teremokImg   },
        { id: 11, title: 'Шаверма №1', rating: 3, img: shavernaImg  },
        { id: 12, title: 'Dodo Pizza', rating: 5, img: dodopizzaImg  },
        { id: 13, title: 'Суши Wok', rating: 4, img: sushiWokImg  },
        { id: 14, title: 'Kebab House', rating: 4, img: kebabHouseImg },
        { id: 15, title: 'Кофемания', rating: 5, img: coffeemaniaImg  },
        { id: 16, title: 'Чайхона №1', rating: 4, img: chaikhonaImg },
        { id: 17, title: 'Папа Джонс', rating: 4, img: papajonsImg  },
        { id: 18, title: 'Вареничная №1', rating: 5, img: varenichnayaImg },
        { id: 19, title: 'Ванлав', rating: 4,  img: vanloveImg },
        { id: 20, title: 'Арома', rating: 4, img: aromaImg },
      ]
    }
  }
}


import kfcImg from '/src/assets/images/kfc.jpg';
import velopizzaImg from '/src/assets/images/velopizza.jpg';
import vitImg from '/src/assets/images/vkusnoitochka.jpg';
import naLavasheImg from '/src/assets/images/naLavashe.jpg';
import pizzaioloImg from '/src/assets/images/pizzaiolo.jpg';
import burgerKingImg from '/src/assets/images/burgerking.png';
import subwayImg from '/src/assets/images/subway.png';
import starbucksImg from '/src/assets/images/starbucks.png';
import teremokImg from '/src/assets/images/teremock.png';
import shavernaImg from '/src/assets/images/shawerma1.webp';
import dodopizzaImg from '/src/assets/images/dodopizza.webp';
import sushiWokImg from '/src/assets/images/sushiwok.jpg';
import kebabHouseImg from '/src/assets/images/kebabhouse.jpg';
import coffeemaniaImg from '/src/assets/images/coffemania.webp';
import chaikhonaImg from '/src/assets/images/chaihana.jpg';
import vanloveImg from '/src/assets/images/vanlove.jpg';
import varenichnayaImg from '/src/assets/images/varenichnaya.jpg';
import aromaImg from '/src/assets/images/aroma.jpg';
import papajonsImg from '/src/assets/images/papajons.jpg';
</script>

<style scoped>
.page {
  padding: 20px;
  min-height: 100vh;
  background-color: #f8f9fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.grid.list {
  grid-template-columns: 1fr;
}

.card {
  border-radius: 12px;
  padding: 15px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
  background: #f0f0f0;
}

.card h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  line-height: 1.3;
}

.rating {
  margin: 0;
  font-size: 16px;
  color: #ff9800;
  font-weight: 500;
}
</style>