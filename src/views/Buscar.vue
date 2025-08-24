<template>
<div class="container py-4">
<h2 class="section-title mb-3">Buscar / Filtrar</h2>


<form class="row g-3 mb-4" @submit.prevent="buscar">
<div class="col-sm-6 col-lg-4">
<label class="form-label">Título</label>
<input v-model.trim="title" class="form-control" placeholder="Ej: Titanes" />
</div>
<div class="col-sm-6 col-lg-4">
<label class="form-label">Ubicación</label>
<input v-model.trim="ubication" class="form-control" placeholder="Ej: POPCINEMA" />
</div>
<div class="col-sm-6 col-lg-4">
<label class="form-label">Género / Type</label>
<input v-model.trim="type" class="form-control" placeholder="Ej: Ciencia Ficcion" />
</div>
<div class="col-12 d-flex gap-2">
<button class="btn btn-accent" :disabled="loading">Buscar</button>
<button type="button" class="btn btn-outline-light" @click="limpiar" :disabled="loading">Limpiar</button>
</div>
</form>


<div v-if="loading" class="text-center my-4">
<div class="spinner-border" role="status"></div>
<div class="mt-2">Buscando…</div>
</div>


<div v-else>
<div v-if="error" class="alert alert-danger">{{ error }}</div>


<div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
<div class="col" v-for="m in resultadosFiltrados" :key="m.imdbID">
<MovieCard :movie="m" @eliminar="onDelete" />
</div>
</div>


<p v-if="!resultadosFiltrados.length && !loading" class="text-center mt-4">Sin resultados…</p>
</div>
</div>
</template>