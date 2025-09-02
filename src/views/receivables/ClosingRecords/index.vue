<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-10 09:38:19
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="ClosingRecords" @handleGetListCb="init">
      <template slot="listTopRightOprSlots">
        <div :key="'businessPage_listTopRightOprSlots'" class="flex_between_center">
          <div class="closing_title">{{ title }}</div>
          <el-button
            class="filter-item primary-btn hasIcon-btn"
            round
            :loading="loading"
            type="primary"
            @click="handleCloseAccounts()">关 帐</el-button>
        </div>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import commonForm from "@/api/commonPage/commonForm";
import { Close } from '@/api/receivables/closingRecords'
export default {
  name: 'ClosingRecordsList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      module: 'recon',
      title:'',
      loading: false
    }
  },
  methods: {
    init () {
      const queryData = {
        id: '0',
        docModel: "BillRecon",
        queryName: "GetCurrentPeriod",
      };
      const params = {
        module: "recon",
        params: { ...queryData },
      };
      commonForm.GetDocumentById({...params,}).then((response) => {
        if (response.data.res_status_code === "0") {
          const {name,value} = response.data.res_content.info;
          this.title = `${name} : ${value}`;
        }
      });
    },
    handleCloseAccounts() {
      this.loading = true
      Close().then((response) => {
        if (response.data.res_status_code === "0") {
          this.$message.success('关帐成功')
          this.$refs.commonList.getList()
        }else{
          this.$message.error(response.data.res_message)
        }
      }).finally(() => {
        this.loading = false
        this.init()
      })
    },
  }
}
</script>
<style lang='scss' scoped>
.closing_title{
  margin-top: -5px;
  margin-right: 10px;
  
}
</style>
