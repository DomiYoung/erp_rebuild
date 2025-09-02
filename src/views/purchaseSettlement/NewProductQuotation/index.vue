<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="true"
        :module-prop="module"
        :doc-model-prop="docModel"
        @handleGetListCb="handleGetListCb"
        @openListLoading="openListLoading"
      >
        <template slot="listTopRightOprSlots">
          <el-button v-if="checkPermissionByMeta('createPower',this.$route.meta.page_functions)=='9'" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            @click="handleBatchCreateCgNewProductPrice()">批量生成标准成本</el-button>
        </template>
        <template slot="tableListSlots">
          <CommonTable
            ref="table"
            :list="list"
            :total="total"
            :list-loading="listLoading"
            :field-conf="field_conf"
            :height="(tableHeight - 30)+ 'px'"
            @refresh="getList"
            @rightMenuOperation="rightMenuOperation"
          >
            <template slot-scope="slotProps" :slot="'ladder_name'">
              <el-link
                v-if="slotProps.row.hava_ladder"
                type="primary"
                style="line-height:16px;vertical-align: baseline;"
                @click="lookladderDetail(slotProps.row)"
              >
                {{ slotProps.row.ladder_name }}
              </el-link>
              <span v-else>
                {{ slotProps.row.ladder_name }}
              </span>
            </template>
          </CommonTable>
        </template>
      </CommonList>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleOpenDetail()"
        >
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" width="950px">
      <p>
        <span>{{ detailObj.wdt_spec_no }}</span>
        <span>{{ detailObj.goods_name }}</span>
      </p>
      <CommonTable
        ref="detailCommonTable"
        :list="detailList"
        :total="0"
        :list-loading="detailListLoading"
        :field-conf-method="fieldConfMethod"
        height="500px"
      />
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogNewProductPriceVisible" :append-to-body="true" title="批量生成标准成本" width="400px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="110px">
        <el-form-item label="生效开始时间" prop="activity_time_from">
          <el-date-picker v-model="formdata.activity_time_from" type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
        </el-form-item>
        <el-form-item label="生效结束时间" prop="activity_time_to">
          <el-date-picker v-model="formdata.activity_time_to" :picker-options="pickerOptions" type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogNewProductPriceVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import commonListApis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import Api from '@/api/purchaseSettlement/newProductQuotationDetail'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'NewProductQuotation',
  directives: { waves },
  components: {
    CommonList,
    CommonTable,
    Contextmenu
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      module: 'erp',
      docModel: 'NewProductQuotation',
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      detailObj: {},
      dialogVisable: false,
      detailList: [],
      detailListLoading: false,
      fieldConfMethod: 'GetNewProductPriceLadderList',
      formdata: {},
      dialogNewProductPriceVisible: false,
      btnLoading: false,
      pickerOptions: {
        disabledDate: date => {
          const { activity_time_from } = this.formdata
          if (activity_time_from) {
            return date.getTime() <= new Date(activity_time_from).getTime()
          }
        }
      },
      ruleForm: {
        activity_time_from: [{ required: true, message: '请选择生效开始时间', trigger: 'change' }],
        activity_time_to: [{ required: true, message: '请选择生效结束时间', trigger: 'change' }]
      }
    }
  },
  methods: {
    checkPermissionByMeta,
    // 打开查询时的列表loading
    openListLoading() {
      this.listLoading = true
    },

    // 回调
    handleGetListCb(data) {
      this.field_conf = data.fieldConf
      this.total = data.total
      this.list = data.list
      this.listLoading = false
    },

    // 右键操作
    rightMenuOperation(data) {
      // 右键点击打开菜单
      const { row, column, event } = data
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    handleCreate() {
      this.$refs.commonList.$refs.commonListSearch.handleCreate()
    },

    handleBatchCreateCgNewProductPrice() {
      this.dialogNewProductPriceVisible = true
      this.$set(this.formdata, 'activity_time_from', undefined)
      this.$set(this.formdata, 'activity_time_to', undefined)
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate()
      })
    },

    handleFilter() {
      this.$refs.commonList && this.$refs.commonList.handleFilter()
    },

    getList(data = {}) {
      this.$refs.commonList && this.$refs.commonList.getList(data)
    },

    lookladderDetail(row) {
      this.detailObj = row
      this.dialogVisable = true
      this.getDetailList()
    },

    getDetailList() {
      this.detailListLoading = true
      const queryData = {
        DocModel: this.docModel,
        queryName: 'GetNewProductPriceLadderList',
        Query: {
          master_id: this.detailObj.id
        }
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      commonListApis.GetList({
        ...params
      }).then(response => {
        this.detailListLoading = false
        if (+response.data.res_status_code === 0) {
          const data_list = response.data.res_content || []
          this.detailList = data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleOpenDetail() {
      this.$router.push({
        path: '/erp/commonForm/purchaseSettlement/NewProductQuotationDetail',
        query: {
          t: +new Date(),
          backPath: '/erp/commonList/purchaseSettlement/NewProductQuotation',
          id: this.activeTableRow.id,
          type: '3'
        }
      })
    },

    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const { activity_time_from, activity_time_to } = this.formdata
          this.btnLoading = true
          Api.BatchCreateCgNewProductPrice({
            activity_time_from,
            activity_time_to
          }).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogNewProductPriceVisible = false
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: '5000'
              })
            }
          }).finally(() => {
            this.btnLoading = false
          })
        }
      })
    }
  }
}
</script>
