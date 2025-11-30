import Vue from 'vue'
import VueRouter from 'vue-router'
import infoList from '../view/infoList/index'

Vue.use(VueRouter)

const routes = [
    {
        path: '/infoList',
        name: 'infoList',
        meta: { title: '共享列表' },
        component: infoList
    }
]

const router = new VueRouter({
    routes
})

export default router
