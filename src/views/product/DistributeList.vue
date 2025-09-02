<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-29 15:21:24
-->
<template>
  <div>
    <div>
      <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
        <template slot="contextMenuItemSlots">
          <el-dropdown-item :disabled="activeTableRow.result" size="mini" icon="el-icon-s-promotion" @click.native="handleRetryOpr()">
            <span>重新推送</span>
          </el-dropdown-item>
        </template>

      </CommonList>
    </div>
  </div>
</template>
<script>
import { CheckPayAccount } from '@/api/DistributeList'
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'DistributeList',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'DataDistribution',
      module: 'erp',
      sendLoading: false,
      activeTableRow: {}
    }
  },
  computed: {},
  watch: {

  },
  methods: {
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    handleRetryOpr() {
      CheckPayAccount({
        id: this.activeTableRow.id
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message.success('操作成功！')
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
