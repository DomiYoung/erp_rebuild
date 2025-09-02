<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="访问日志" name="DocRawAccessLog"/>
      <el-tab-pane label="分享日志" name="DocShareLog"/>
    </el-tabs>
    <DocRawAccessLog v-show="activeName=='DocRawAccessLog'" ref="DocRawAccessLog" :height="height-50"/>
    <DocShareLog v-show="activeName=='DocShareLog'" :height="height-50"/>
  </div>
</template>

<script>
import DocRawAccessLog from './components/DocRawAccessLog'
import DocShareLog from './components/DocShareLog'
export default {
  name: 'DocAccessLog',
  components: {
    DocRawAccessLog,
    DocShareLog
  },
  props: {
    height: {
      type: Number,
      default: 100
    }
  },
  data() {
    return {
      activeName: 'DocRawAccessLog'
    }
  }
}
</script>
