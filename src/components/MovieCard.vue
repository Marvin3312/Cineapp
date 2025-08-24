<template>
<div class="card h-100 movie">
<img v-if="movie.Poster" :src="movie.Poster" class="card-img-top" :alt="movie.Title" />
<div class="card-body d-flex flex-column">
<div class="d-flex align-items-start justify-content-between gap-2 mb-2">
<h5 class="card-title mb-0">{{ movie.Title }}</h5>
<span class="badge">{{ movie.Type }}</span>
</div>
<p class="card-text small flex-grow-1">{{ movie.description }}</p>
<ul class="list-unstyled small mb-3">
<li><strong>Año:</strong> {{ movie.Year }}</li>
<li><strong>Ubicación:</strong> {{ movie.Ubication }}</li>
<li><strong>Estado:</strong> <span :class="movie.Estado ? 'text-success' : 'text-danger'">{{ movie.Estado ? 'Activo' : 'Inactivo' }}</span></li>
</ul>
<div class="d-flex gap-2 mt-auto">
<router-link :to="{ name:'editar', params:{ imdbID: movie.imdbID } }" class="btn btn-sm btn-outline-light">Editar</router-link>
<button class="btn btn-sm btn-outline-danger" @click="$emit('eliminar', movie)">Eliminar</button>
</div>
</div>
</div>
</template>


<script setup>
const props = defineProps({ movie: { type: Object, required: true } })
</script>