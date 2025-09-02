<template>
  <div class="">
    <div>
      <CommonList ref="commonList" :select-init="selectInit" module-prop="recon" doc-model-prop="NCAgencyBalanceDiff" >
        <template slot="multipleListTopBtns" slot-scope="multipleData">
          <el-button v-waves :loading="loading" class="filter-item" type="primary" @click="handleAdjust(multipleData.scopeData)">实时调整</el-button>
          <el-button
                    v-waves
                    :loading="exportFlag"
                    type="primary"
                    size="mini"
                    @click="handleExport(multipleData.scopeData)"
                  >导出明细</el-button>
        </template>
        <template slot="contextMenuListSlots" slot-scope="slotProps">
          <el-dropdown-item v-if="slotProps.scopeRow.status === 0" size="mini" icon="el-icon-edit" loading @click.native="handlePreAdjust(slotProps)">
            <span>预调整</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="slotProps.scopeRow.status === 0" size="mini" icon="el-icon-edit" loading @click.native="handleRightAdjust(slotProps)">
            <span>实时调整</span>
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

    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="预调整" width="1000px">
      <div class="filter-container top_10 " >
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-select
              v-trim
              v-model="listQuery.type"
              class="filter-item"
              filterable
              clearable
              placeholder="类型"
              style="width: 130px"
            >
              <el-option
                v-for="item in TypeList"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>

            <el-select
              v-trim
              v-model="listQuery.nc_shop_no"
              class="filter-item"
              filterable
              clearable
              placeholder="店铺"
              style="width: 130px"
            >
              <el-option
                v-for="item in ncShopList"
                :key="item.shop_no"
                :label="item.shop_name"
                :value="item.shop_no"
              />
            </el-select>

            <el-select
              v-trim
              v-model="listQuery.company_code"
              class="filter-item"
              filterable
              clearable
              placeholder="客商"
              style="width: 130px"
            >
              <el-option
                v-for="item in companyList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>

            <el-input
              v-trim
              v-model="listQuery.trade_no"
              class="filter-item"
              placeholder="JY单号"
              clearable
              filterable
              style="width: 130px"
              @keyup.enter.native="handleFilter"
            />

          </div>
          <div slot="searchButton" class="searchButton">
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          </div>
        </AdvancedSearch>
        <CommonTable
          :list="list"
          :list-query="listQuery"
          :total="total"
          :list-loading="listLoading"
          field-conf-method="df_nc_agency_diff_tbl.GetDFDiffDetail"
          style="padding-top: 10px"
          height="45vh"
          @refresh="getList"
        />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button :loading="loading" type="primary" @click="handleSubmit()">实时调整</el-button>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import Log from '@/components/Log'
import waves from '@/directive/waves' // Waves directive
import {
  BeginAdjust,
  GetDFDiffDetail
} from '@/api/ncAgencyBalanceDiffTableList'
import {
  GetBaseDataByCodetype,
  GetShopList,
  GetDFCompanyList
} from '@/api/common'
export default {
  name: 'NCAgencyBalanceDiffTableList',
  components: {
    CommonList,
    AdvancedSearch,
    CommonTable,
    Log

  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      visible: false,
      loading: false,
      dialogVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      logData: {},
      isCustom: true,
      idList: [],
      TypeList: [],
      ncShopList: [],
      companyList:[],
      exportFlag:false,

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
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
    exportBlob,
    async getInfo() {
      await this.handleGetBaseDataByCodetype('nc_balance_diff_type', 'TypeList')
      GetShopList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.ncShopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
       GetDFCompanyList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
       * @description:实时调整
       * @param {type}
       * @return {type}
       */

    handleAdjust(multipleData) {
      this.$confirm('确定实时调整吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = multipleData.map(item => item.id)
          this.loading = true
          BeginAdjust(params).then(response => {
            this.loading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '调整成功'
              })
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
            .catch(res => {
            })
        }).catch(() => {})
    },

    /**
     * @description: 只有待调整状态可以勾选
     * @param {*} row
     * @return {*}
     */

    selectInit(row, index) {
      if (row.status === 0) {
        return true
      } else {
        return false
      }
    },

    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'df_nc_agency_diff_tbl',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 预调整
     * @return {*}
     */
    handlePreAdjust(slotProps) {
      this.dialogVisible = true
      this.idList = [slotProps.scopeRow.id]
      this.handleFilter()
    },

    /**
     * @description: 实时调整
     * @param {*} slotProps
     * @return {*}
     */
    handleRightAdjust(slotProps) {
      this.idList = [slotProps.scopeRow.id]
      this.handleSubmit(this.idList)
    },

    /**
     * @description: 重置搜索框
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 查询重置分页
     * @param {*} row
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 查询
     * @param {*}
     * @return {*}
     */

    getList() {
      this.listLoading = true
        for (var key in this.listQuery) {
        if (this.listQuery[key] == '') {
          delete this.listQuery[key]
        }
      }
      const params = {
        id: this.idList[0],
        ...this.listQuery
      }
      GetDFDiffDetail(params).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
         * @description: 实时调整
         * @param {*}
         * @return {*}
         */
    handleSubmit(idList) {
      this.$confirm('确定实时调整吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = idList
          this.loading = true
          BeginAdjust(params).then(response => {
            this.loading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '调整成功'
              })
              this.dialogVisible = false
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
            .catch(res => {
            })
        }).catch(() => {})
    },

        /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport(multipleData) {
      
      this.exportFlag = true
      const params = {
        docModel: 'NCAgencyBalanceDiffExportDetail',
        queryName: 'GetNCAgencyBalanceDiffDetailExportList',
        Query: {
          ids: multipleData.map(item => item.id)
        }
      }
      const paramsObj = {
        module: 'recon',
        params: { ...params }
      }

      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        this.exportBlob(res)
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
