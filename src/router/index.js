import Vue from 'vue'
import VueRouter from 'vue-router'
import myCom from '../view/my/index'

Vue.use(VueRouter)

const routes = [
    {
        path: '/myCom',
        name: 'myCom',
        component: myCom
    }
]

const router = new VueRouter({
    routes
})

export default router
