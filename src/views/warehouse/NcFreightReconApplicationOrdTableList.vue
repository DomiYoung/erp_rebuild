<template>
  <div class="">
    <div>
      <CommonList ref="commonList" module-prop="nc" doc-model-prop="NcFreightReconApplicationOrder" >
        <template slot="contextMenuListSlots" slot-scope="slotProps">
          <!-- <el-dropdown-item size="mini" icon="el-icon-check" loading @click.native="handleSubmit(slotProps)">
            <span>继续对账</span>
          </el-dropdown-item> -->
          <!-- 系统对账中才有重新对账 -->
          <el-dropdown-item v-if="slotProps.scopeRow.recon_status == 5" size="mini" icon="el-icon-upload2" @click.native="handleRepeatRecon(slotProps)">
            <span>重新对账</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(slotProps)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import {
  StartRecon // 触发对账
} from '@/api/repertory/freightBillManagement'
export default {
  name: 'NcFreightReconApplicationOrder',
  components: {
    CommonList,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      isCustom: true,
      logData: {}

    }
  },
  computed: {},
  watch: {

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
    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'doc_recon_application_tbl',
          serviceCode: 'nc'
        }
      }
    },
    // 重新对账
    handleRepeatRecon(row) {
      const params = {
        aBillId: row.scopeRow.id,
        bBillId: 0,
        reconBillId: 0,
        aBillType: 'AlipayFreight',
        bBillTypeB: 'FreightCharge',
        reconType: 'AlipayFreight'
      }
      StartRecon(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          console.log('触发对账成功')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
