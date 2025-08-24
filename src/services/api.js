const BASE_URL = 'https://movie.azurewebsites.net'


async function http(method, url, { body } = {}){
const res = await fetch(`${BASE_URL}${url}`, {
method,
headers: { 'Content-Type': 'application/json' },
body: body ? JSON.stringify(body) : undefined,
})
if(!res.ok){
const text = await res.text().catch(()=> '')
throw new Error(`HTTP ${res.status} – ${text}`)
}
// Algunos endpoints DELETE pueden no devolver JSON
const contentType = res.headers.get('content-type') || ''
return contentType.includes('application/json') ? res.json() : null
}


export const api = {
// Lista/filtra por título y ubicación
getMovies: async ({ title = '', ubication = '' } = {}) => {
const q = new URLSearchParams({ title, ubication })
return http('GET', `/api/cartelera?${q.toString()}`)
},
// Obtiene por imdbID
getMovieById: async (imdbID) => {
const q = new URLSearchParams({ imdbID })
return http('GET', `/api/cartelera?${q.toString()}`)
},
// Crea
createMovie: async (movie) => http('POST', '/api/cartelera', { body: movie }),
// Actualiza (se espera objeto completo)
updateMovie: async (movie) => http('PUT', '/api/cartelera', { body: movie }),
// Elimina por imdbID
deleteMovie: async (imdbID) => {
const q = new URLSearchParams({ imdbID })
return http('DELETE', `/api/cartelera?${q.toString()}`)
},
}