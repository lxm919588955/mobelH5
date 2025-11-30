# mobel

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

src/
├── components/
│   ├── base/          # 基础通用组件（布局、导航、UI）
│   │   ├── AppLayout.vue
│   │   ├── AppNavBar.vue
│   │   ├── AppButton.vue
│   │   └── ...
│   ├── business/      # 业务核心组件（用户、列表、表单、订单）
│   │   ├── user/
│   │   │   ├── UserAvatar.vue
│   │   │   └── ...
│   │   ├── list/
│   │   ├── form/
│   │   └── order/
│   ├── native/        # 原生交互组件（桥接、支付、分享）
│   │   ├── NativeBridge.vue
│   │   ├── NativePay.vue
│   │   └── ...
│   └── utils/         # 工具辅助组件（倒计时、骨架屏）
│       ├── CountDown.vue
│       ├── Skeleton.vue
│       └── ...
├── store/             # Vuex状态管理（全局配置、用户状态）
├── utils/             # 工具函数（JSBridge封装、请求封装）
└── views/             # 页面组件（使用上述组件组合业务页面）
