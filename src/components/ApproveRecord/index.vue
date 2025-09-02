<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-09 11:55:14
 * @LastEditors: your name
 * @LastEditTime: 2021-06-25 16:13:55
-->
<template>
  <div class="">
    <span v-if="bPMScheduleList.length===0">暂无审批数据</span>
    <el-timeline v-else>
      <el-timeline-item
        v-for="(activity, index) in bPMScheduleList"
        :key="index"
        :color="switchNodeWord( activity.record&&activity.record.result ).color"
      >
        <div v-if="!activity.record&&!activity.record_outputs">
          <span style="color:#909399">{{ activity.Name }} </span>
        </div>
        <div v-if="activity.record&&Object.keys(activity.record).length>0">
          <p>
            <span :style="{ color: switchNodeWord( activity.record.result ).color }">{{ activity.record.user_name }} {{ switchNodeWord( activity.record.result ).nodeStatus }} </span>
            <span :style="{ color: switchNodeWord( activity.record.result ).color }">{{ activity.record.approve_time }} </span>
          </p>
          <p>
            <span :style="{ color: switchNodeWord( activity.record.result ).color }">{{ activity.record.remark }} </span>
          </p>
        </div>
        <div v-if="activity.record_outputs&&activity.record_outputs.length > 0" class="historyRecord">
          <div v-for="(el, elindex) in activity.record_outputs" :key="elindex">
            <p>
              <span>{{ el.user_name }} {{ switchNodeWord( el.result ).nodeStatus }} </span>
              <span>{{ el.approve_time }} </span>
            </p>
            <p>
              <span>{{ el.remark }} </span>
            </p>
          </div>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script>

export default {
  name: 'ApproveRecord',
  components: {
  },
  directives: {
  },
  props: {
    bPMScheduleList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {

    }
  },
  computed: {},
  watch: {},
  watch: {
    bPMScheduleList: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.bPMScheduleList = newVal
        }
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    switchNodeWord(type) {
      const len = this.bPMScheduleList.length
      let obj = {
        color: '',
        nodeStatus: ''
      }
      if (len > 1) {
        switch (type) {
          case '0':
            obj = {
              color: '#409eff',
              nodeStatus: '提交审核'
            }
            break
          case '05':
            obj = {
              color: '#67c23a',
              nodeStatus: '一级审批通过'
            }
            break
          case '10':
            obj = {
              color: '#67c23a',
              nodeStatus: '二级审批通过'
            }
            break
          case '15':
            obj = {
              color: '#67c23a',
              nodeStatus: '三级审批通过'
            }
            break
          case '30':
            obj = {
              color: '#67c23a',
              nodeStatus: '审批通过'
            }
            break
          case '35':
            obj = {
              color: '#f56c6c',
              nodeStatus: '审核驳回'
            }
            break
          default:
            break
        }
      }
      return obj
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.historyRecord {
    border: 2px dotted #dcdfe6;
    border-radius: 4px;
    padding: 2px;
    max-height: 200px;
    overflow-y: auto;
    span {
        color: #909399;
    }
}
/deep/ .el-timeline {
    padding-left: 2px;
}
p {
    padding: 2px;
    margin: 0;
    margin-bottom: 2px;
}

/deep/ .el-timeline-item__wrapper {
    padding-left: 16px;
}
</style>
