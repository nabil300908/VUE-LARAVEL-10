// import vue router
import { createRouter, createWebHistory } from 'vue-router'

// define routes
const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('../views/home.vue')
    },
    {
        path: '/posts',
        name: 'posts.index',
        component: () => import('../views/posts/index.vue')
    },
    {
        path: '/posts/create',
        name: 'posts.create',
        component: () => import('../views/posts/create.vue')
    },
    {
        path: '/posts/edit/:id',
        name: 'posts.edit',
        component: () => import('../views/posts/edit.vue')
    }
]

// create router
const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
