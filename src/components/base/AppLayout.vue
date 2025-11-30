<template>
  <!-- 根布局容器：适配安全区 + 原生容器边距 -->
  <div
      class="app-layout"
      :style="{
      paddingTop: safeAreaTop + 'px', // 刘海屏顶部安全区
      paddingBottom: safeAreaBottom + 'px', // 底部小黑条安全区
      marginTop: nativeNavHeight + 'px', // 原生导航栏占位（若原生隐藏则为0）
      marginBottom: nativeTabHeight + 'px' // 原生Tab栏占位（若原生隐藏则为0）
    }"
  >
    <!-- 内容插槽：页面核心内容 -->
    <slot name="content"></slot>

    <!-- 原生交互遮罩：用于拦截原生手势（如侧滑返回），按需显示 -->
    <div
        v-if="isBlockNativeGesture"
        class="native-gesture-mask"
        @touchstart.stop=""
    ></div>
  </div>
</template>

<script>
import { Vue, Component, Prop, Watch } from 'vue-property-decorator'
import { SafeArea } from 'vant' // Vant安全区工具
import NativeBridge from '@/components/native/NativeBridge' // 原生桥接组件（需提前实现）

@Component({
  name: 'AppLayout',
  components: { SafeArea }
})
export default class AppLayout extends Vue {
  // ===== Props配置 =====
  /** 是否阻塞原生手势（如混合App侧滑返回） */
  @Prop({ type: Boolean, default: false }) isBlockNativeGesture!: boolean

  /** 自定义顶部内边距（覆盖安全区默认值） */
  @Prop({ type: Number, default: 0 }) customSafeTop!: number

  /** 自定义底部内边距（覆盖安全区默认值） */
  @Prop({ type: Number, default: 0 }) customSafeBottom!: number

  // ===== 状态管理 =====
  /** 顶部安全区高度（刘海屏适配） */
  safeAreaTop = 0

  /** 底部安全区高度（底部小黑条适配） */
  safeAreaBottom = 0

  /** 原生导航栏高度（混合App原生导航占位） */
  nativeNavHeight = 0

  /** 原生Tab栏高度（混合App原生Tab占位） */
  nativeTabHeight = 0

  /** 是否为混合App环境 */
  isNativeEnv = false

  // ===== 生命周期 =====
  created() {
    // 初始化环境判断（混合App/H5）
    this.isNativeEnv = this.judgeNativeEnv()
    // 初始化安全区高度
    this.initSafeArea()
    // 混合App环境下，获取原生容器尺寸
    if (this.isNativeEnv) {
      this.getNativeContainerSize()
      // 监听原生容器尺寸变化（如旋转屏幕）
      this.listenNativeContainerChange()
    }
  }

  destroyed() {
    // 移除原生事件监听，避免内存泄漏
    if (this.isNativeEnv) {
      NativeBridge.off('containerSizeChange', this.handleContainerSizeChange)
    }
  }

  // ===== 计算属性 =====
  /** 最终顶部安全区高度（自定义优先，否则用默认安全区） */
  get finalSafeTop() {
    return this.customSafeTop > 0 ? this.customSafeTop : this.safeAreaTop
  }

  /** 最终底部安全区高度（自定义优先，否则用默认安全区） */
  get finalSafeBottom() {
    return this.customSafeBottom > 0 ? this.customSafeBottom : this.safeAreaBottom
  }

  // ===== 监听 =====
  @Watch('customSafeTop')
  onCustomSafeTopChange(newVal: number) {
    this.safeAreaTop = newVal > 0 ? newVal : this.getSystemSafeTop()
  }

  @Watch('customSafeBottom')
  onCustomSafeBottomChange(newVal: number) {
    this.safeAreaBottom = newVal > 0 ? newVal : this.getSystemSafeBottom()
  }

  // ===== 核心方法 =====
  /** 判断是否为混合App环境（根据UA或原生桥接是否存在） */
  judgeNativeEnv(): boolean {
    const ua = window.navigator.userAgent
    // 需与原生开发约定UA标识（如混合App UA包含「CustomNativeApp」）
    return /CustomNativeApp|Cordova|HBuilder/i.test(ua) || NativeBridge.isSupport()
  }

  /** 初始化系统安全区高度（基于Vant SafeArea工具） */
  initSafeArea() {
    // Vant SafeArea.getSafeArea() 返回 { top, bottom, left, right }
    const safeArea = SafeArea.getSafeArea()
    this.safeAreaTop = this.getSystemSafeTop(safeArea.top)
    this.safeAreaBottom = this.getSystemSafeBottom(safeArea.bottom)
  }

  /** 获取系统顶部安全区高度（兼容不同设备） */
  getSystemSafeTop(defaultTop = 0): number {
    // 适配iOS刘海屏（默认20px，刘海屏44px/48px）、Android全面屏
    if (this.isIos()) {
      return defaultTop > 20 ? defaultTop : 20 // iOS默认安全区顶部20px，刘海屏会更大
    } else {
      return Math.max(defaultTop, 0) // Android多数设备顶部安全区为0
    }
  }

  /** 获取系统底部安全区高度（兼容不同设备） */
  getSystemSafeBottom(defaultBottom = 0): number {
    // iOS刘海屏底部安全区34px，Android全面屏可能为0或更大
    if (this.isIos()) {
      return defaultBottom > 0 ? defaultBottom : 34
    } else {
      return Math.max(defaultBottom, 0)
    }
  }

  /** 判断是否为iOS设备 */
  isIos(): boolean {
    return /iPhone|iPad|iPod/i.test(window.navigator.userAgent)
  }

  /** 混合App环境：获取原生容器尺寸（导航栏/Tab栏高度） */
  getNativeContainerSize() {
    // 调用原生桥接方法，获取原生容器配置（需与原生约定方法名）
    NativeBridge.callNative('getContainerConfig', {})
        .then((res: { navHeight: number; tabHeight: number }) => {
          this.nativeNavHeight = res.navHeight || 0
          this.nativeTabHeight = res.tabHeight || 0
        })
        .catch((err: any) => {
          console.warn('获取原生容器尺寸失败，使用默认值', err)
          this.nativeNavHeight = 0
          this.nativeTabHeight = 0
        })
  }

  /** 监听原生容器尺寸变化（如旋转屏幕、原生导航栏显示/隐藏） */
  listenNativeContainerChange() {
    NativeBridge.on('containerSizeChange', this.handleContainerSizeChange)
  }

  /** 原生容器尺寸变化回调 */
  handleContainerSizeChange = (res: { navHeight: number; tabHeight: number }) => {
    this.nativeNavHeight = res.navHeight || 0
    this.nativeTabHeight = res.tabHeight || 0
  }
}
</script>

<style scoped lang="scss">
// 根布局容器：100%视口高度，适配原生容器
.app-layout {
  width: 100vw;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f5f5f5; // 混合App默认背景色，可通过页面覆盖
  overflow-x: hidden; // 禁止横向滚动
  overflow-y: auto; // 纵向滚动
  -webkit-overflow-scrolling: touch; // iOS滚动回弹效果
}

// 原生手势拦截遮罩：全屏透明遮罩，阻止原生手势（如侧滑返回）
.native-gesture-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999; // 确保在最上层
  pointer-events: auto; // 拦截触摸事件
}

// 适配混合App WebView滚动优化
::v-deep(body) {
  margin: 0;
  padding: 0;
  overflow: hidden;
}
</style>
