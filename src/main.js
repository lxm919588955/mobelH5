import Vue from 'vue'
import App from './App.vue'
import router from './router'
import Vant from 'vant'
import 'vant/lib/index.css'
import 'normalize.css/normalize.css'

Vue.use(Vant)

// 可选：全局挂载 Vant 工具类（如 Toast/Dialog），方便组件内直接调用
Vue.prototype.$toast = Vant.Toast
Vue.prototype.$dialog = Vant.Dialog
Vue.prototype.$notify = Vant.Notify
Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App),
}).$mount('#app')
