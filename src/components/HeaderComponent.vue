<template>

<header>
    <div class="headerBody">
      <div class="headerLeft">
        <a href="/"><img src="/src/assets/icons/iconLogo.svg" alt="Logo" height="45px" width="50px" pointer-events: none></a>
          <input class="search-input"
            v-model="searchQuery"
            placeholder="Поиск..."  
          >                          
          <input class="location-input"
          v-model="searchLocation"
          placeholder="Ваш Адрес"         
          >
      </div>
                  
      <nav class="headerNav">
          <a href="/cart" id="headerCart"> Корзина </a>
          <a href="/profile"> <img src="/src/assets/icons/profileIcon.svg" alt="Profile"> </a>
      </nav>
    </div>
    
  </header>

</template>


<style>


@import "src/assets/styles/header.css";

</style>
