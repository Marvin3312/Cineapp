<template>
<div class="container py-4">
<div class="d-flex align-items-center justify-content-between mb-3">
<h2 class="section-title mb-0">Cartelera</h2>
<div class="d-flex gap-2">
<router-link class="btn btn-accent" :to="{ name: 'nueva' }">Nueva película</router-link>
<router-link class="btn btn-outline-light" :to="{ name: 'buscar' }">Buscar / Filtrar</router-link>
</div>
</div>


<div v-if="loading" class="text-center my-5">
<div class="spinner-border" role="status"></div>
<div class="mt-2">Cargando cartelera…</div>
</div>


<div v-else>
<div v-if="error" class="alert alert-danger">{{ error }}</div>


<div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
<div class="col" v-for="m in movies" :key="m.imdbID">
<MovieCard :movie="m" @eliminar="onDelete" />
</div>
</div>


<div v-if="!movies.length && !error" class="text-center py-5">
<p>No hay películas para mostrar.</p>
</div>
</div>
</div>
</template>


<script setup>
import { onMounted, ref } from 'vue'
import { api } from '../services/api'
import MovieCard from '../components/MovieCard.vue'


const movies = ref([])
const loading = ref(false)
const error = ref('')


async function load(){
loading.value = true
error.value = ''
try{
movies.value = await api.getMovies()
}catch(e){
error.value = e.message
}finally{
loading.value = false
}
}


async function onDelete(movie){
</script>