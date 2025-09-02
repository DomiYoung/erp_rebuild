<template>
  <div class="">
    <div class="selectgroup flex_around_center">
      <el-select
        v-trim
        v-model="nc_id"
        :clearable="isCanClear ? true : false"
        :no-data-text="'请输入主体信息'"
        :remote-method="querySearchAsync"
        :loading="loading"
        :disabled="isCanEdit ? false : true"
        filterable
        remote
        reserve-keyword
        placeholder="请选择客户主体"
        @change="chooseNCid"
      >
        <el-option v-for="item in customerList" :key="item.id" :label="item.name" :value="item.id"/>
      </el-select>
      <el-button v-if="isCanEdit" icon="el-icon-more" @click="open"/>
    </div>

    <!-- 弹窗 -->
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" :close-on-click-modal="false" title="选择主体" width="80%">
      <div class="filter-container chooseMain">
        <el-select v-trim v-model="listQuery.enterprises_type" clearable filterable placeholder="境内/外" class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter">
          <el-option v-for="item in enterprises_type_option" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.name" placeholder="主体名称" clearable filterable style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <!-- <el-button v-waves v-if="!isFilter" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">创建主体</el-button> -->
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        :row-class-name="'cp'"
        :height="400"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
        header-cell-class-name="headerstyle"
        @row-click="chooseCustomer"
        @sort-change="sortChange"
        @row-contextmenu="openMenu"
      >
        <el-table-column label="客户主体" width="250" sortable="custom" prop="name" align="left">
          <template slot-scope="scope">
            <div class="flex_between_center">
              <div>
                <el-tag v-if="scope.row.name_type == 1" type="success">个人</el-tag>
                <el-tag v-if="scope.row.name_type == 0" type="primary">公司</el-tag>
                <span>{{ scope.row.name }}</span>
              </div>
              <i v-if="scope.row.status == 2" class="el-icon-more addcolor" title="待财务审核"></i>
              <i v-if="scope.row.status == 5" class="el-icon-success minuscolor" title="验证通过并推送NC"></i>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="财务编码" sortable="custom" prop="nc_customer_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.nc_customer_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="是否境外" sortable="custom" prop="enterprises_type" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.enterprises_type == '0'" type="primary">境内</el-tag>
            <el-tag v-if="scope.row.enterprises_type == '1'" type="primary">境外</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="法人姓名" sortable="custom" prop="legal_person_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.legal_person_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="注册号/统一社会信用代码" width="180" sortable="custom" prop="registration_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.registration_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="注册地" sortable="custom" prop="registration" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.registration }}</span>
          </template>
        </el-table-column>
        <el-table-column label="营业期限" width="250" sortable="custom" prop="period_start" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.period_start) }}-{{ parseTime(scope.row.period_end) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="公司类型" sortable="custom" prop="type_dscrb" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.type_dscrb }}</span>
          </template>
        </el-table-column>
        <el-table-column label="营业执照" sortable="custom" prop="business_license" align="left">
          <template slot-scope="scope">
            <a v-if="scope.row.business_license" :href="baseurl + scope.row.business_license" target="view_window">
              <svg-icon class-name="link" icon-class="link" />
              点击查看
            </a>
          </template>
        </el-table-column>
        <el-table-column label="是否一般纳税人" width="140" sortable="custom" prop="is_general_tax" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.is_general_tax == 1" type="primary">是</el-tag>
            <el-tag v-if="scope.row.is_general_tax == 2" type="primary">否</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <Contextmenu ref="menu" :append="'dialog'">
        <div slot="menuList">
          <el-dropdown-item
            :disabled="activeTableRow.status == '2' && !activeTableRow.nc_customer_no ? false : true"
            size="mini"
            icon="el-icon-edit"
            @click.native="handleEdit(activeTableRow)"
          >
            <span>修改</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <pagination v-show="total > 0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" class="chooseMain" @pagination="getList" />
    </el-dialog>
    <!-- 新增主体弹窗 -->
    <el-dialog :title="type == 'create' ? '新增' : '编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" width="60%">
      <MerchantInfo
        v-if="dialogFormVisible"
        :type="type"
        :formdata-object="formdataObject"
        :is-must-upload="true"
        @handleSuccessCb="handleSuccessCb"
        @handleCloseMerchant="handleCloseMerchant"
      />
    </el-dialog>
  </div>
</template>
<script>
import { GetMerchantList, IsLinkedProvider, IsLinkedHr } from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import MerchantInfo from '@/components/MerchantInfo'
import { GetBaseDataByCodetype } from '@/api/common'

export default {
  name: 'ChooseMain',
  components: { Pagination, UploadFile, Contextmenu, MerchantInfo },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: null
    },
    ncId: {
      type: [String, Number]
    },
    ncName: {
      type: String
    },
    ncCode: {
      type: [String, Number],
      default: ''
    },
    ncForm: {
      type: Object
    },
    enterprisesType: {
      type: String
    },
    isCanEdit: {
      type: Boolean,
      default: true
    },
    // 是否检验有供应商关联
    isCheckLink: {
      type: Boolean,
      default: true
    },
    // 是否可以清空
    isCanClear: {
      type: Boolean,
      default: true
    },
    // 是否是在筛选中
    isFilter: {
      type: Boolean,
      default: false
    },
    typeCom: {
      type: String,
      default: ''
    },
    isNeedFilter: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      name_typeLog: '', // 个人或者公司
      baseurl: process.env.BASE_CDN_API,
      BASE_CDN_API: process.env.BASE_CDN_API,
      nc_id: this.ncId,
      nc_name: this.ncName,
      nc_code: this.ncCode,
      nc_form: {},
      enterprises_type: this.enterprisesType,
      customerList: [],
      dialogTableVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      listLoading: false,
      loading: false,
      tableKey: 0,
      total: 0,
      list: [],
      type: 'create',
      dialogFormVisible: false,
      enterprises_type_option: [
        { value: '0', label: '境内' },
        { value: '1', label: '境外' }
      ],
      is_general_tax: [
        { value: 1, label: '是' },
        { value: 2, label: '否' }
      ],
      status: [
        { value: -1, label: '审核状态(全部)' },
        { value: 0, label: '待验证' },
        { value: 1, label: '待业务审核' },
        { value: 2, label: '待财务审核' },
        { value: 5, label: '验证通过' }
      ],
      activeTableRow: {},
      formdataObject: {}, // 客商主体信息
      categoryListStr: ''
    }
  },
  watch: {
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.customerList = []
      this.getNCForm()
    },
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.customerList = []
      this.getNCForm()
    },
    ncCode(newVal, oldVal) {
      this.nc_code = newVal
      this.customerList = []
      this.getNCForm()
    },
    nc_id(newVal, oldVal) {
      this.$emit('update:ncId', newVal)
      this.$emit('update:ncForm', this.nc_form)
    },
    enterprises_type(newVal, oldVal) {
      this.$emit('update:enterprisesType', newVal)
      this.$emit('update:ncForm', this.nc_form)
    },
    nc_name(newVal, oldVal) {
      this.$emit('update:ncName', newVal)
      this.$emit('update:enterprisesType', this.enterprises_type)
      this.$emit('update:ncForm', this.nc_form)
    },
    nc_code(newVal, oldVal) {
      this.$emit('update:ncCode', newVal)
      this.$emit('update:ncForm', this.nc_form)
    }
  },

  created() {
    // Simplified assignment using logical OR (||) operator
    this.nc_id = this.ncId || this.nc_id
    this.nc_name = this.ncName || this.nc_name
    this.nc_code = this.ncCode || this.nc_code
    // Invoke getInfo method
    this.getInfo()
  },

  mounted() {
    if (this.$refs.table) {
      this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
        this.$refs.menu.closeMenu()
      })
    }
  },

  methods: {
    /**
     * @description: 打开对话框
     * @return {*}
     */
    open() {
      this.dialogTableVisible = true
    },

    /**
     * @description: 获取信息
     * @return {*}
     */
    getInfo() {
      // 合并了对 nc_name 和 isNeedFilter 的检查
      if (this.nc_name) {
        this.fetchMerchantList()
      } else if (this.isNeedFilter) {
        this.getCategoryList()
      } else {
        this.getList()
      }
    },

    /**
     * @description: 获取商家列表
     * @return {*}
     */
    fetchMerchantList() {
      GetMerchantList({
        name: this.nc_name,
        page_size: 20,
        page_no: 1
      }).then(this.handleMerchantListResponse)
    },

    /**
     * @description: 处理商家列表响应
     * @param {*} response
     * @return {*}
     */
    handleMerchantListResponse(response) {
      if (response.data.res_status_code === '0') {
        this.customerList = response.data.res_content.data_list
      } else {
        this.displayErrorMessage(response.data.res_message)
      }
    },

    /**
     * @description: 获取分类列表,选择供应商分类为"营销类市场-供应商"
     * @return {*}
     */
    getCategoryList() {
      GetBaseDataByCodetype({
        codetype: 'celeb_plateform_provider_type'
      }).then(
        res => {
          if (res.data.res_status_code === '0') {
            this.categoryListStr = res.data.res_content.map(item => item.value).join(',')
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
    },

    /**
     * @description: 获取列表
     * @return {*}
     */

    getList() {
      const COMPANY_TYPE = '2,3'
      this.listLoading = true
      const filterParams = this.isNeedFilter ? { company_type: COMPANY_TYPE, category_list: this.categoryListStr } : {}
      const params = { ...this.listQuery, ...filterParams }

      GetMerchantList(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 排序改变
     * @param {*} data
     * @return {*}
     */
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },

    /**
     * @description: 处理过滤
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 选择NCid
     * @param {*} i
     * @return {*}
     */
    chooseNCid(i) {
      this.customerList.forEach(element => {
        if (i == element.id) {
          this.chooseCustomer(element)
        }
      })
    },

    /**
     * @description: 选择客户
     * @param {*} i
     * @return {*}
     */
    chooseCustomer(i) {
      this.name_typeLog = i.name_type // 个人公司
      this.$emit('handleNameType', this.name_typeLog) // 取公司个人值
      // 请求接口判断是否有过关联供应商
      if (this.isCheckLink) {
        IsLinkedProvider({
          input: i.id
        }).then(response => {
          if (response.data.res_status_code == 0) {
            if (response.data.res_content == 0) {
              this.dialogTableVisible = false
              this.nc_id = i.id
              this.nc_name = i.name
              this.nc_code = i.code
              this.enterprises_type = i.enterprises_type
              this.nc_form = i
              this.customerList = []
              this.customerList.push({ id: i.id, name: i.name, code: i.code })
              this.$emit('select', this.nc_id)
            } else {
              this.nc_id = ''
              this.nc_name = ''
              this.nc_code = ''
              this.enterprises_type = ''
              this.customerList = []
              this.$message({
                type: 'error',
                message: '此主体已有关联供应商，请确认'
              })
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        if (this.typeCom === 'RedOrganization') {
          IsLinkedHr({
            input: i.id
          }).then(response => {
            if (response.data.res_status_code == 0) {
              if (response.data.res_content == 0) {
                this.dialogTableVisible = false
                this.nc_id = i.id
                this.nc_name = i.name
                this.nc_code = i.code
                this.enterprises_type = i.enterprises_type
                this.nc_form = i
                this.customerList = []
                this.customerList.push({ id: i.id, name: i.name, code: i.code })
                this.$emit('select', this.nc_id)
              } else {
                this.nc_id = ''
                this.nc_name = ''
                this.nc_code = ''
                this.enterprises_type = ''
                this.customerList = []
                this.$message({
                  type: 'error',
                  message: '此主体已有关联客商，请确认'
                })
              }
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          this.dialogTableVisible = false
          this.nc_id = i.id
          this.nc_name = i.name
          this.nc_code = i.code
          this.enterprises_type = i.enterprises_type
          this.customerList = []
          this.customerList.push({ id: i.id, name: i.name, code: i.code })
          this.$emit('select', this.nc_id)
        }
      }
      this.$emit('selectAll', i)
    },

    /**
     * 异步查询搜索结果
     * @param {string} queryString - 查询字符串
     */
    querySearchAsync(queryString) {
      const PAGE_SIZE = 20
      const PAGE_NO = 1
      const COMPANY_TYPE = '2,3'
      const baseParams = { name: queryString, page_size: PAGE_SIZE, page_no: PAGE_NO }
      const filterParams = this.isNeedFilter ? { company_type: COMPANY_TYPE, category_list: this.categoryListStr } : {}
      const params = { ...baseParams, ...filterParams }

      GetMerchantList(params).then(response => {
        if (response.data.res_status_code == 0) {
          this.customerList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 新增
     * @return {*}
     */
    handleAdd() {
      this.formdataObject = {}
      this.type = 'create'
      this.dialogFormVisible = true
    },

    /**
     * @description: 编辑
     * @param {*} i
     * @return {*}
     */
    handleEdit(i) {
      this.formdata = Object.assign({}, i)
      this.formdataObject = Object.assign({}, i)
      this.type = 'edit'
      this.dialogFormVisible = true
    },

    /**
     * @description: 打开菜单
     * @param {*} row
     * @param {*} column
     * @param {*} event
     * @return {*}
     */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 获取NC表单
     * @return {*}
     */
    getNCForm() {
      if (this.ncId && this.ncName) {
        GetMerchantList({
          id: this.ncId,
          page_size: 20,
          page_no: 1
        }).then(response => {
          if (response.data.res_status_code == 0) {
            const { data_list } = response.data.res_content
            data_list.forEach(element => {
              if (element.id == this.ncId) {
                this.nc_form = element
                this.$emit('update:ncForm', this.nc_form)
                this.customerList = []
                const { code, id, name } = element
                this.customerList.push({
                  id,
                  name,
                  code
                })
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },

    /**
     * @description: 关闭商家窗口
     * @return {*}
     */
    handleCloseMerchant() {
      this.formdataObject = {}
      this.dialogFormVisible = false
    },

    /**
     * @description: 客商主体新增成功回调
     * @param {*} data
     * @return {*}
     */
    handleSuccessCb(data) {
      this.chooseCustomer(data)
    },

    parseTime,
    amountFormat
  }
}
</script>
<style lang="scss" scoped>
.selectgroup {
  width: 100%;
  justify-content: space-between;
  /deep/ .el-button--mini {
    padding: 6px;
  }
}
.selectgroup .el-select {
  flex: 1;
  /deep/ .el-input__inner {
    padding: 8px;
  }
}

.hlDetail-card-class {
  .selectgroup .el-select {
    // width: 88%;
    /deep/ .el-input__inner {
      padding: 8px;
    }
  }
}
/deep/.chooseMain .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>

