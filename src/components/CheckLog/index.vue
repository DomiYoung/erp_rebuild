<!--
 * @Descripttion: 查阅日志
 * @Author: etong
 * @Date: 2022-03-01 18:47:33
 * @LastEditors: WangQi
 * @LastEditTime: 2022-03-02 16:25:36
-->
<template>
  <div class="checkLog-detail">
    <ul v-loading="listLoading" v-if="checkLogList && checkLogList.length > 0" class="mg_0 no-padding">
      <li v-for="( item, index ) in checkLogList" :key="index" class="flex_between_center pd5_0 border-bottom-d7">
        <p class="color7f mg_0"><span class="fz-m">{{ item.user_name }}</span><span class="fz-13">（查阅）</span></p>
        <p class="color7f fz-s mg_0">{{ parseTime(item.update_time) }}</p>
      </li>
    </ul>
  </div>

</template>

<script>
import { GetViewedLog } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { deepClone, parseTime } from '@/utils/index'

export default {
  name: 'CheckLog',
  directives: { waves },
  props: {
    docModel: {
      type: [String, Number],
      default: ''
    },
    id: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      checkLogList: [],
      listLoading: false,
      idToString: ''
    }
  },
  watch: {
    id: {
      handler: function(newVal, oldVal) {
        if (newVal && +newVal !== +oldVal) {
          this.$set(this, 'idToString', newVal.toString())
          this.getCheckLog()
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    parseTime,
    getCheckLog() {
      this.listLoading = true
      GetViewedLog({
        biz_order_id: this.idToString,
        doc_model: this.docModel
      }).then(async(response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.$set(this, 'checkLogList', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

