import { createRouter, createWebHistory } from 'vue-router'
import Cartelera from './views/Cartelera.vue'
import Buscar from './views/Buscar.vue'
import FormularioPelicula from './views/FormularioPelicula.vue'


const routes = [
{ path: '/', name: 'home', component: Cartelera },
{ path: '/buscar', name: 'buscar', component: Buscar },
{ path: '/nueva', name: 'nueva', component: FormularioPelicula },
{ path: '/editar/:imdbID', name: 'editar', component: FormularioPelicula, props: true },
]


const router = createRouter({
history: createWebHistory(),
routes,
})


export default router