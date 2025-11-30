<template>
<div class="infoList">
  <div class="showHistoryVersion" @click="alertPopup">查看历史版本</div>
  <div class="tip marginTop48">文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本</div>
  <div class="tip">文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本</div>
  <div class="tip">文本文本文本文本文本文本文本文本文本文本：</div>

  <table class="table">
    <tr>
      <th>名称</th>
      <th>使用场景</th>
      <th>使用目的</th>
      <th>使用目的所涉及系统权限</th>
      <th>所涉及个人信息范围</th>
      <th>个人信息处理规则</th>
    </tr>
    <tr v-for="item in 40" :key="item">
      <td>名称名称名称</td>
      <td>使用场景使用场景使用场景使用场景使用场景</td>
      <th>使用目的使用目、的使、用目的、用目的用目的</th>
      <th>无</th>
      <th>所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围所涉及个人信息范围</th>
      <th>http://linklinklinklinklink.com</th>
    </tr>
  </table>
  <div class="tip">ios端：</div>
  <table class="table">
    <tr>
      <th>名称</th>
      <th>使用场景</th>
      <th>使用目的</th>
      <th>使用目的所涉及系统权限</th>
      <th>个人信息处理规则</th>
    </tr>
    <tr v-for="item in 57" :key="item">
      <td>名称名称名称</td>
      <td>使用场景使用场景使用场景使用场景使用场景</td>
      <th>使用目的使用目、的使、用目的、用目的用目的</th>
      <th>无</th>
      <th>http://linklinklinklinklink.com</th>
    </tr>
  </table>

  <div class="tip">h5小程序端：</div>
  <table class="table">
    <tr>
      <th>名称</th>
      <th>使用场景</th>
      <th>使用目的</th>
      <th>使用目的所涉及系统权限</th>
      <th>个人信息处理规则</th>
    </tr>
    <tr v-for="item in 2" :key="item">
      <td>名称名称名称</td>
      <td>使用场景使用场景使用场景使用场景使用场景</td>
      <th>使用目的使用目、的使、用目的、用目的用目的</th>
      <th>无</th>
      <th>http://linklinklinklinklink.com</th>
    </tr>
  </table>
  <van-popup v-model="show" class="versionPopup" closeable position="bottom">
<!--    <div class="popupTitle">历史版本</div>-->
    <van-picker
        title="标题"
        show-toolbar
        :columns="columns"
        @change="onChange"
    />
    <van-button class="confirmBtn" type="info" block>确认</van-button>
  </van-popup>

</div>
</template>

<script>
export default {
  name: "InfoList",
  data() {
    return {
      show: false,
      columns: ['2025-11-11', '2025-11-12', '2025-11-13', '2025-11-14', '2025-11-15', '2025-11-16']
    }
  },
  methods: {
    alertPopup() {
      console.log('alertPopup')
      this.show = true
    },
    onChange (e, val, index) {
      console.log('onChange', e, val, index)
    },
    confirm () {
      console.log('confirm', confirm)
    },
  }
}
</script>

<style scoped lang="less">
.infoList {
  height: 100vh;
  position: relative;
  .showHistoryVersion{
    position: fixed;
    top: 0;
    left: 0;
    width: 200%;
    font-size: 32px;
    line-height: 48px;
    color: blue;
    padding: 0 32px;
    border-bottom: 2px solid #ddd;
    background: #fdfdfd;
  }
  .tip {
    font-size: 32px;
    line-height: 48px;
    font-weight: bolder;
    letter-spacing: 0;
    margin-top: 48px;
    padding: 32px;
  }
  .marginTop48 {
    margin-top: 48px;
  }
  .table {
    border: 2px solid black;
    width: calc(100% - 64px);
    border-spacing: 0;
    margin: 32px;
    td, th {
      border: 1px solid #eee;
      overflow-wrap: anywhere;
    }
  }

  .versionPopup {
    //position: relative;
    height: 50vh;
    border-radius: 24px 24px 0 0;
    .confirmBtn {
      position: absolute;
      bottom: 20px;
    }
  }
}
</style>
