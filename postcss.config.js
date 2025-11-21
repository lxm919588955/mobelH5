module.exports = {
    plugins: {
        'postcss-px-to-viewport': {
            viewportWidth: 375, // 设计稿宽度（主流是 375px，若设计稿是 750px 则设为 750）
            viewportHeight: 667, // 设计稿高度（可选，一般不影响）
            unitPrecision: 5, // 转换后保留的小数位数
            viewportUnit: 'vw', // 目标单位（vw 优先，也可设为 vh）
            selectorBlackList: ['van-'], // 不转换的选择器前缀（排除 Vant/NutUI 组件）
            minPixelValue: 1, // 小于 1px 的值不转换
            mediaQuery: false, // 是否转换媒体查询中的 px
            exclude: [/node_modules/], // 排除的文件目录（如第三方库）
        },
    },
}
