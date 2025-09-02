<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <div class="parent">
        <div class="son">
          <div class="son_padding">合并前发票号</div>
          <el-input v-model="invoiceBefore" :rows="18" clearable type="textarea"/>
        </div>
        <div class="flex_center">
          <div class="son_height">
            <el-button
              :loading = "loading"
              :disabled="invoiceBefore.length == 0 ? true : false"
              size="mini"
              type="primary"
              icon="el-icon-arrow-right"
              @click="handleMerge()"
            >合并</el-button>

          </div>
          <div class="son_height">
            <el-button
              :disabled="invoiceAfter.length == 0 ? true : false"
              :loading = "loadingParse"
              size="mini"
              type="success"
              icon="el-icon-arrow-left"
              @click="handleParse()"
            >解析</el-button>

          </div>
          <div class="son_height" >
            <el-button
              size="mini"
              icon="el-icon-refresh"
              @click="handleClean()"
            >一键清空</el-button>

          </div>
        </div>
        <div class="son">
          <div class="son_padding">合并后发票号</div>
          <el-input v-model="invoiceAfter" :rows="18" type="textarea"/>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import {
  MergeInvoice,
  ParseInvoice
} from '@/api/InvoiceCheck'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'InvoiceMergeTableList',
  components: {},
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      invoiceBefore: '',
      invoiceAfter: '',
      loading: false,
      loadingParse: false
    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {

  },

  mounted() {
    // 页面进入时加载内容时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
    // this.getList()
  },
  methods: {
    // 方法
    /**
     * @description: 合并操作
     * @param {*} invoiceBefore
     * @return {*}
     */

    handleMerge() {
      this.loading = true
      const params = {
        invoiceNoList: this.invoiceBefore.length ? this.invoiceBefore.split(/[(\r\n)\r\n]+/).join(',').split(',') : []
      }
      MergeInvoice(params).then(res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          this.$message.success(res.data.res_message)
          this.invoiceAfter = res.data.res_content
        } else if (res.data.res_status_code === '2') {
          this.$message.error(res.data.res_message)
          this.invoiceAfter = res.data.res_content
        } else if (res.data.res_status_code === '1') {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 发票解析
     * @param {*} invoiceBefore
     * @return {*}
     */

    handleParse() {
      this.loadingParse = true
      const params = {
        invoiceNo: this.invoiceAfter
      }
      ParseInvoice(params).then(res => {
        this.loadingParse = false
        if (res.data.res_status_code === '0') {
          if (res.data.res_content) {
            this.invoiceBefore = res.data.res_content.join('\n')
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 一键清空
     * @param {*} invoiceBefore
     * @return {*}
     */

    handleClean() {
      this.invoiceBefore = ''
      this.invoiceAfter = ''
    }

  }
}
</script>
<style scoped lang="scss">
 .parent{
   margin: 20px 0px 0px 30px;
   width:1000px;
   height:500px;
   display:flex;
   justify-content:space-between
 }
 .son{
   width:400px;
   height:400px

 }
 .son_padding{
   padding-bottom: 10px;
 }
 .son_height{
   height:40px
 }
 .flex_center{
   padding-top:150px;
   display: flex;
   flex-direction: column;
   align-items: center;
 }

 .flex_center .son_height:nth-child(3){
   margin-top:40px
 }

</style>
