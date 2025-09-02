<!-- 选择模具 -->
<template>
  <div>
    <div v-if="showSelect" class="flex_between_center">
      <el-select
        v-model.trim="Mould_Code"
        :remote-method="remoteMethod"
        :loading="loading"
        class="w100"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请输入模具名称"
        @change="handleChange">
        <el-option
          v-for="item in moldList"
          :key="item.id"
          :label="item.mould_name"
          :value="item.mould_code" />
      </el-select>
      <!-- :label="'【'+item.mould_code+'】'+item.mould_name +' '+ item.org_short_name" -->
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen"/>
    </div>
    <el-dialog
      :title="'选择模具'"
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      top="5vh"
      width="1000px">
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="listQuery.mould_code"
            placeholder="请输入模具编码"
            clearable
            filterable
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.mould_name"
            placeholder="请输入模具名称"
            clearable
            filterable
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.company_nc_org_no"
            filterable
            clearable
            placeholder="请选择所属公司"
            style="width: 250px"
            class="filter-item"
          >
            <el-option v-for="item in companyList" :key="item.org_code" :label="item.org_name" :value="item.org_code"/>
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.provider_no"
            :remote-method="remoteMethodCust"
            :loading="loadingCust"
            style="width: 250px"
            class="filter-item"
            clearable
            filterable
            remote
            reserve-keyword
            placeholder="供应商"
          >
            <el-option
              v-for="item in logistics_company_custList"
              :key="item.provider_no"
              :label="item.provider_name"
              :value="item.provider_no"
            />
          </el-select>
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter" />
        </div>
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          :height="height-50"
          class="tableStyle2"
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle2"
          @current-change="handleCurrentChange"
        >
          <el-table-column label=" " width="50">
            <template slot-scope="scope">
              <el-radio v-model="formdata.selectId" :label="scope.row.id">
                <span class="el-radio__label"></span>
              </el-radio>
            </template>
          </el-table-column>
          <el-table-column
            label="模具编码"
            sortable
            prop="mould_code"
            align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.mould_code }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="模具名称"
            sortable
            prop="mould_name"
            align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.mould_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="所属公司"
            sortable
            prop="org_short_name"
            align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.org_short_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :show-overflow-tooltip="true"
            label="供应商"
            sortable
            prop="provider_name"
            align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.provider_name }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination
          v-show="total>0"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getList" />
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible=false">取 消</el-button>
          <el-button :disabled ="formdata.selectId?false:true" type="primary" @click="handleAdd">确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import Apis from '@/api/commonPage/commonList.js'
import {
  getCreatePaymentOrgList
} from '@/utils/purchaseSettlement'
import {
  GetLogisticsCompanyByCondition // 供应商
} from '@/api/stockcontrol'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'ChooseMold',
  components: {
    Pagination
  },
  props: {
    height: {
      type: Number,
      default: 500
    },
    mouldCodeProp: {
      type: [String, Number]
    },
    mouldNameProp: {
      type: String,
      default: ''
    },
    showSelect: {
      type: Boolean,
      default: true
    },
    type: {
      type: String,
      default: null
    },
    providerId: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        status: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      logistics_company_custList: [],
      loadingCust: false,
      companyList: [],
      currentSelectItem: {},
      Mould_Code: this.mouldCodeProp,
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      loading: false
    }
  },

  watch: {
    // 当前由编辑和查看回显的值
    mouldCodeProp: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.Mould_Code = newVal
          // 回显模具名称
          this.remoteMethod(this.mouldNameProp)
        }
      }
    }
  },
  mounted() {
    if (this.$refs.table) {
      this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
        this.$refs.menu.closeMenu()
      })
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },

  methods: {
    handleOpen() {
      this.$nextTick(() => {
        this.dialogTableVisible = true
        this.$set(this.formdata, 'selectId', null)
      })
      this.getList()
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    // 获取列表
    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MouldConfig',
        queryName: 'GetMouldConfigPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    handleCurrentChange(row) {
      this.currentSelectItem = row
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      // 获取所属公司
      getCreatePaymentOrgList({ code_type: 'paid_account_pay' }).then(data => {
        this.companyList = data
      })
    },

    /**
     * @description: 获取供应商下拉
     * @return {*}
     */
    remoteMethodCust(query) {
      if (query !== '') {
        this.loadingCust = true
        const params = {
          provider_name: query
        }
        params.is_forwarder = 1
        GetLogisticsCompanyByCondition(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.loadingCust = false
            const arr = res.data.res_content.data_list
            this.logistics_company_custList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.logistics_company_custList = []
      }
    },

    // 新增
    handleAdd() {
      this.$emit('updateDetailList', this.currentSelectItem)
      this.dialogTableVisible = false
    },

    remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        const { page_size, page_no, ...Query } = this.listQuery
        const PageInfo = {
          page_size,
          page_no
        }
        const params = {
          DocModel: 'MouldConfig',
          queryName: 'GetMouldConfigPageList',
          Query: Query,
          ...PageInfo
        }
        // 模糊查询
        params.Query.mould_name = query
        const paramsObj = {
          module: 'erp',
          params: { ...params }
        }
        Apis.GetDocumentPageList(paramsObj).then(res => {
          this.loading = false
          if (res.data.res_status_code === '0') {
            this.moldList = res.data.res_content.data_list
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        }).catch(
          err => this.$message({
            type: 'error',
            message: err,
            duration: '5000'
          })
        )
      }
    },
    handleChange(item) {
      console.log(item)
      let activeItem = {}
      this.moldList.forEach(element => {
        if (element.mould_code === item) {
          activeItem = element
        }
      })
      this.$emit('updateDetailList', activeItem)
    }

  }
}

</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
