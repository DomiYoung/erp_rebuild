<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-22 14:09:03
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-02-07 14:05:02
 * @FilePath: \oak\src\views\stockcontrol\moldManagement\components\MoldRefundInfoTab.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="show-detail_tab-container">
    <el-form ref="form" :model="formdata" label-position="right" label-width="100px" style="height:100%;">
      <el-tabs v-trim v-model="activeName">
        <el-tab-pane v-if="formdata.rebates_state === 'Y'" label="物料明细" name="MaterialDetails">
          <MaterialDetailsInfo ref="MaterialDetailsInfo" :formdata="formdata" />
          <keep-alive/>
        </el-tab-pane>
        <el-tab-pane v-if="formdata.rebates_state === 'Y'" label="物料入库明细" name="MaterialWarehousDetails" >
          <keep-alive>
            <MaterialWarehousDetailInfo ref="MaterialWarehousDetailInfo" :formdata="formdata" />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane v-if="formdata.rebates_state === 'Y'" label="物料退货出库明细" name="MaterialReturnIssueDetails" >
          <keep-alive>
            <MaterialReturnIssueDetailInfo ref="MaterialReturnIssueDetailInfo" />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="合同" name="contract" >
          <keep-alive>
            <iframe :src="`${BASE_CDN_API}${mainfiles}`" width="100%" height="580px"></iframe>
          </keep-alive>
        </el-tab-pane>
      </el-tabs>
    </el-form>
  </div>
</template>

<script>
import MaterialDetailsInfo from './MaterialDetailsInfo' // 物料明细列表
import MaterialWarehousDetailInfo from './MaterialWarehousDetailInfo' // 物料入库明细列表
import MaterialReturnIssueDetailInfo from './MaterialReturnIssueDetailInfo' // 物料退货出库明细
import { GetContractFilesByNo } from '@/api/contractSign'
export default {
  name: 'SkuStockInfo',
  components: {
    MaterialDetailsInfo,
    MaterialWarehousDetailInfo,
    MaterialReturnIssueDetailInfo
  },
  props: {
    formdata: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      activeName: 'MaterialDetails',
      BASE_CDN_API: process.env.BASE_CDN_API,
      mainfiles: ''
    }
  },
  watch: {
    'formdata.rebates_state': {
      handler(newValue, oldValue) {
        this.activeName = newValue === 'Y' ? 'MaterialDetails' : 'contract'
      }
    },

    'formdata.contract_no': {
      handler(newValue, oldValue) {
        if (newValue) {
          this.GetContract()
        }
      }
    }
  },
  created() {
  },
  methods: {

    /**
     * @description: 查询合同号
     * @param {*}
     * @return {*}
     */
    GetContract() {
      GetContractFilesByNo({ contract_no: this.formdata.contract_no }).then(res => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content.mainfiles.length !== 0) {
            this.mainfiles = res.data.res_content.mainfiles[0]
          }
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

<style lang="scss" scoped>
.show-detail_tab-container {
  .table-wrapper {
    height: 100%;
    /deep/ .common_table-container{
      height: calc(30vh - 90px);
    }
  }
}
</style>
