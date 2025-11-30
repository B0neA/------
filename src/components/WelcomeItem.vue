<script> 
// import ProductCard from './components/ProductCard.vue' // подключим позже; пока можно без него 
 
export default { 
  name: 'ProductsView', 
  components: {  
    // На этом шаге рендерим "черновой" список без компонента. 
    // Ниже, когда вынесем карточку в ProductCard.vue, вернём эту строку: 
    // ProductCard 
  }, 
  data() { 
    return { 
      // Режим отображения карточек: 'grid' (сетка) или 'list' (список) 
      view: 'grid', 
 
      // Исходные данные (список товаров) 
      products: [ 
        { id: 1, title: 'KFC',  rating: 4,   }, 
        { id: 2, title: 'Велопицца',       rating: 5 }, 
        { id: 3, title: 'Вкусно и точка',      rating: 3  },
        { id: 4, title: 'На лаваше',  rating: 4  }, 
        { id: 5, title: 'Pizzaiolo', rating: 4  }, 
       
      ], 
 
    } 
  }, 
  computed: { 
    // Удобный флаг для шаблона: true, если выбран режим "сетка" 
    isGrid() { return this.view === 'grid' } 
  }, 
  methods: { 
    // Переключатель между "сетка" и "список" 
    toggleView() { this.view = this.isGrid ? 'list' : 'grid' } 
  } 
} 
</script> 
 
<template> 
  <section class="page"> 
    
 
    <!-- Пока просто черновой список, без отдельного компонента --> 
    <div :class="['grid', {list: !isGrid}]"> 
      <article v-for="p in products" :key="p.id" class="card"> 
        
        <img>{{ p.img }}
        
        <h3>{{ p.title }}</h3> 
 

        <p class="rating" aria-label="Рейтинг: {{ p.rating }}"> 
          {{ '★' }} {{ p.rating }} 
        </p> 
 
      </article> 
    </div> 
  </section> 
</template> 
 
<style> 
template{ display: flex;align-items: center;justify-content: space-between; }
.page { display:flex; flex-direction: column;  gap:12px; margin-top: 20px; width: 95%; } 
.toolbar { display:flex; align-items:center; justify-content:space-between; } 
.controls { display:flex; gap:12px; align-items:center; } 
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; } 
.grid.list { display: block; } 
.card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px; } 
.price { font-weight: 600; } 
.stock.out { color: #b91c1c; } 
.rating { margin: 6px 0; } 
</style>