<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-18 18:11:22
-->
<template>
  <div>
    <div>
      <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
        <template slot="listTopRightOprSlots">
          <el-button :loading="sendLoading" type="primary" round class="filter-item primary-btn hasIcon-btn" icon="el-icon-s-promotion" @click="handleSend">推送NC</el-button>
        </template>
        <template slot="contextMenuItemSlots">
          <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelOpr()">
            <span>删除</span>
          </el-dropdown-item>
        </template>

      </CommonList>
    </div>
  </div>
</template>
<script>
import { SendSampleNcPostDataVoucherMessageMQ } from '@/api/sampleOrderTax/sampleOrderTax'
import CommonList from '@/views/commonPage/commonList'
import CommonApis from '@/api/commonPage/common.js'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'SampleOrderVoucherModuleList',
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
      docModel: 'SampleOrderVoucherModule',
      module: 'nc',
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
    handleDelOpr() {
      const tipMsg = this.activeTableRow.status === 0 ? '确定删除?' : '删除凭证前请确定NC系统中凭证已删除！'
      this.$refs.commonList && this.$refs.commonList.handleDelOpr(this.activeTableRow, tipMsg)
    },
    handleSend() {
      this.sendLoading = true
      SendSampleNcPostDataVoucherMessageMQ().then(res => {
        this.sendLoading = false
        if (+res.data.res_status_code === 0) {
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
