<template>
  <div>
    <!-- 导入 tab -->
    <div class="padding-10-container margin_10">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.file_name" placeholder="文件名" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.user_name" placeholder="上传人" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
            <el-date-picker
              v-model="listQuery.start_time"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy - MM - dd "
              value-format="yyyy-MM-dd 00:00:00"
              placeholder="上传时间起"
              @keyup.enter.native="handleFilter"/>
            <el-date-picker
              v-model="listQuery.end_time"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy - MM - dd "
              value-format="yyyy-MM-dd 23:59:59"
              placeholder="上传时间止"
              @keyup.enter.native="handleFilter"/>
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          </div>
          <div slot="searchList" class="filter-container">
          </div>
        </AdvancedSearch>
        <CommonTable
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="'50vh'"
          :selection="true"
          :select-init="selectInit"
          style="padding-top: 10px"
          @getSelectionData="handleSelectionChange"
          @refresh="getList"
        />

      </div>
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="50px">
        <el-form-item label="账期" prop="payment_date">
          <el-date-picker
            v-model.trim="formdata.payment_date"
            type="month"
            placeholder="选择账期"
            style="width:200px;"
            value-format="yyyy-MM" />
        </el-form-item>
      </el-form>

    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'Import',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
    queryName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      multipleSelection: [],
      formdata: {
        payment_date: ''
      },
      rules: {
        payment_date: [{ required: true, message: '请选择账期', trigger: 'change' }]
      }
    }
  },

  methods: {
    // 方法

    /**
     * @description: 校验表单
     * @return {*}
     */
    validateForm() {
      return new Promise((resolve, reject) => {
      // 检查 multipleSelection 是否为空
        const isMultipleSelectionEmpty = this.multipleSelection.length === 0
        this.$refs['formdata'].validate(valid => {
          if (valid && !isMultipleSelectionEmpty) {
            resolve(true)
          } else {
            let errorMsg = ''
            if (!valid) {
              errorMsg = '请选择账期'
            }
            if (isMultipleSelectionEmpty) {
              errorMsg = '请勾选文件'
            }
            reject(errorMsg)
          }
        })
      })
    },

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'recon',
        params: {
          DocModel: 'AlipayBillData',
          queryName: this.queryName || 'GetAlipayUploadFileList',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          // this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    selectInit(row, index) {
      return true
    },

    /**
     * @description: 勾选
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    }

  }
}
</script>
<style scoped lang="scss">
.margin_10{
  margin-top: 10px;
}
</style>
