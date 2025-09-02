<!-- 品牌配置 -->
<template>
  <div class="redMan-accountBrandConf-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="true" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-input v-trim v-model="listQuery.brand_code" placeholder="品牌编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.brand_name" placeholder="品牌名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="请选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.states" class="filter-item " style="width: 120px;" clearable filterable placeholder="请选择状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in statesList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate">新增</el-button>
          <el-button :disabled="multipleSelection.length>0?false:true" class="filter-item" icon="el-icon-time" type="primary" @click="handleBatchDelay">批量延期</el-button>
          <el-button :disabled="multipleSelection.length>0?false:true" class="filter-item" icon="el-icon-minus" type="primary" @click="handleBatchDelete">批量删除</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
          <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleDownload">导出</el-button>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="生效时间范围" prop="effectiveDate">
                  <el-date-picker v-trim v-model="listQuery.effectiveDate" style="width: 100%;" type="daterange" unlink-panels range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="失效时间范围" prop="expireDate">
                  <el-date-picker v-trim v-model="listQuery.expireDate" style="width: 100%;" type="daterange" unlink-panels range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入备注" clearable>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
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
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @selection-change="handleSelectionChange">
      <el-table-column
        type="selection"
        width="35"/>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='effective_date'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row[item.field_code], '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='expire_date'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row[item.field_code], '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_user_name'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{ scope.row[item.field_code] }}</div>
            <div>{{ parseTime(scope.row.create_time) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='update_user_name'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div>{{ scope.row[item.field_code] }}</div>
            <div>{{ parseTime(scope.row.update_time) }}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='discount_rate'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row[item.field_code]">{{ scope.row[item.field_code]*100 }}%</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='brand_code'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="isNaN(scope.row[item.field_code])">{{ scope.row[item.field_code]}}</div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='states'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <tag v-if="scope.row.states=='生效中'" :scene="'success'" size="mini">生效中</tag>
            <tag v-if="scope.row.states=='未生效'" :scene="'danger'" size="mini">未生效</tag>
            <tag v-if="scope.row.states=='已失效'" :scene="'cancel'" size="mini">已失效</tag>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 新增/编辑 -->
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" width="500px">
      <el-form v-loading="loading" ref="send" :rules="formRules" :model="formdata" class="send-wrapper" label-position="right" label-width="80px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="店铺" prop="shop_no">
              <el-select v-trim v-model="formdata.shop_no" clearable filterable placeholder="请选择店铺" style="width:100%;">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="品牌" prop="brand_code">
              <el-select v-trim v-model="formdata.brand_code" :remote-method="brandRemoteMethod" :loading="brandloading" clearable filterable remote placeholder="请选择品牌" style="width:100%;">
                <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="仓库" prop="warehouse_no">
              <el-select v-trim v-model="formdata.warehouse_no" clearable filterable placeholder="请选择仓库" style="width:100%;">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="时间类型" prop="date_clearing_type">
              <el-select v-trim v-model="formdata.date_clearing_type" clearable filterable placeholder="请选择时间类型" style="width:100%;">
                <el-option v-for="item in dateTypeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="生效时间" prop="dateTime">
              <el-date-picker v-trim v-model="formdata.dateTime" style="width: 100%;" type="daterange" unlink-panels range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="折扣" prop="discount_rate">
              <el-input v-trim v-model="formdata.discount_rate" placeholder="请输入折扣" clearable type="number">
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" placeholder="请输入备注" clearable type="textarea">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="handleSubmitSave">确定</el-button>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <!-- <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="上传" width="800px">
      <el-form ref="sendUpload" :rules="uploadrules" :model="uploadFormdata" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"/>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="filePath">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="uploadFormdata.filePath" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="uploadBtnLoading" type="primary" @click="submitFile">确认</el-button>
      </div>
    </el-dialog> -->
    <!-- delay -->
    <el-dialog :visible.sync="dialogDelayVisible" :close-on-click-modal="false" :append-to-body="true" title="批量延期" width="500px">
      <el-form ref="delayForm" :rules="delayrules" :model="formdata2" label-position="left" label-width="100px">
        <el-form-item label="延期至" prop="Postpone">
          <el-date-picker v-trim v-model="formdata2.Postpone" value-format="yyyy-MM-dd" type="date" placeholder="选择日期"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDelayVisible = false">取消</el-button>
        <el-button :loading="delayBtnLoading" type="primary" @click="submitDelay">确认</el-button>
      </div>
    </el-dialog>
    <UploadTemplate ref="uploadTemplate" templateCode="celeb_brand_import" :maxFiles="1" @submitFile="submitFile" />
  </div>
</template>
<script>
import UploadTemplate from "@/components/UploadTemplate";
import {
  GetBrandConfigList,
  AddBrandConfig,
  DeriveBrandConfigList,
  DeleteBrandConfig,
  UpdateBrandConfig,
  DeleteBrandConfigList,
  GetWarehouseListIncludeAll,
  ImportBrandConfig,
  DelayBrandConfigList
} from '@/api/onlineCelebrity/redManAccountConf'
import { GetShopByClearingShop, GetBaseDataByCodetype, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import _ from 'lodash'
export default {
  name: 'RedManAccountBillConf',
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile, UploadTemplate },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      loading: false,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      statesList: [],
      type: 'create',
      exampleFile: `${process.env.BASE_Download_API}Templates/品牌模板.xlsx`,
      formdata: {
        shop_no: '',
        brand_code: '',
        date_clearing_type: '1',
        dateTime: [],
        discount_rate: ''
      },
      formRules: {
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }],
        brand_code: [{ required: true, message: '请选择品牌', trigger: 'change' }],
        date_clearing_type: [{ required: true, message: '请选择时间类型', trigger: 'change' }],
        dateTime: [{ required: true, message: '请选择生效时间', trigger: 'change' }],
        discount_rate: [{ required: true, message: '请输入折扣', trigger: 'blur' }],
        warehouse_no: [{ required: true, message: '请选择仓库', trigger: 'change' }]
      },
      multipleSelection: [],
      shopList: [],
      dateTypeList: [],
      brandList: [],
      dialogVisible: false,
      dialogUploadVisible: false,
      uploadBtnLoading: false,
      brandloading: false,
      uploadFormdata: {},
      uploadrules: { filePath: [{ required: true, message: '请上传文件', trigger: 'change' }] },
      dialogDelayVisible: false,
      delayBtnLoading: false,
      delayrules: { Postpone: [{ required: true, message: '请选择时间', trigger: 'change' }] },
      formdata2: { Postpone: '' },
      warehouseList: [],
      submitLoading: false
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    initListQuery() {
      // 有效期
      if (this.listQuery.effectiveDate) {
        this.listQuery.begin_effective_date = this.listQuery.effectiveDate[0]
        this.listQuery.end_effective_date = this.listQuery.effectiveDate[1]
      } else {
        this.listQuery.begin_effective_date = ''
        this.listQuery.end_effective_date = ''
      }
      // 失效
      if (this.listQuery.expireDate) {
        this.listQuery.begin_expire_date = this.listQuery.expireDate[0]
        this.listQuery.end_expire_date = this.listQuery.expireDate[1]
      } else {
        this.listQuery.begin_expire_date = ''
        this.listQuery.end_expire_date = ''
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetBrandConfigList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetWarehouseListIncludeAll().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopByClearingShop({ is_use: true,realizable_method: -1,is_kol_clearing:1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 时间类型 date_clearing_type
      GetBaseDataByCodetype({ codetype: 'date_clearing_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.dateTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 状态
      GetBaseDataByCodetype({ codetype: 'effective_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.statesList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    barandDebounce: _.debounce(
      async function(brand_name) {
        this.brandloading = true
        await GetBrandList({ brand_name, is_use: true }).then(response => {
          if (response.data.res_status_code == 0) {
            this.brandloading = false
            this.brandList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }, 500),
    // 品牌下拉
    async brandRemoteMethod(brand_name) {
      if (brand_name === '') return this.brandList = []
      await this.barandDebounce(brand_name)
    },
    // 新增
    handleCreate() {
      this.type = 'create'
      this.dialogVisible = true
      this.$nextTick(() => {
        this.formdata = {
          shop_no: '',
          brand_code: '',
          warehouse_no: '',
          date_clearing_type: '1',
          dateTime: [],
          discount_rate: ''
        }
        this.$refs['send'].resetFields()
      })
    },
    // 新增/编辑保存
    handleSubmitSave() {
      this.$refs.send.validate(valid => {
        if (valid) {
          this.submitLoading = true
          if (this.formdata.dateTime) {
            this.formdata.effective_date = this.formdata.dateTime[0]
            this.formdata.expire_date = this.formdata.dateTime[1]
          } else {
            this.formdata.effective_date = ''
            this.formdata.expire_date = ''
          }
          if (this.type == 'create') {
            AddBrandConfig(this.formdata).then(res => {
              if (res.data.res_status_code == 0) {
                this.dialogVisible = false
                this.submitLoading = false
                this.getList()
              } else {
                this.submitLoading = false
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            UpdateBrandConfig(this.formdata).then(res => {
              if (res.data.res_status_code == 0) {
                this.submitLoading = false
                this.dialogVisible = false
                this.getList()
              } else {
                this.submitLoading = false
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          }
        } else {
          this.submitLoading = false
          return false
        }
      })
    },
    // 编辑
    async handleEdit(row) {
      this.type = 'edit'
      this.dialogVisible = true
      this.loading = true
      await this.brandRemoteMethod(row.brand_name)
      this.formdata = _.cloneDeep(row)
      this.$set(this.formdata, 'discount_rate', this.formdata.discount_rate * 100)
      this.$set(this.formdata, 'dateTime', [this.formdata.effective_date, this.formdata.expire_date])
      await this.$nextTick()
      this.loading = false
    },
    // 批量延期
    handleBatchDelay() {
      this.delayBtnLoading = false
      this.dialogDelayVisible = true
      this.$nextTick(() => {
        this.$refs.delayForm.resetFields()
      })
    },
    submitDelay() {
      this.$refs['delayForm'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata2)
          const multipleSelection = []
          this.multipleSelection.forEach(element => {
            multipleSelection.push(element.id)
          })
          formdata.idstr = multipleSelection.join(',')
          this.delayBtnLoading = true
          DelayBrandConfigList(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.delayBtnLoading = false
              this.dialogDelayVisible = false
              this.getList()
            } else {
              this.delayBtnLoading = false
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 批量删除
    handleBatchDelete() {
      this.$confirm(`确定批量删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const multipleSelection = []
        this.multipleSelection.forEach(element => {
          multipleSelection.push(element.id)
        })
        const idstr = multipleSelection.join(',')
        DeleteBrandConfigList({ idstr: idstr, types: 0 }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch((e) => {
        console.log(e)
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 删除
    handleDelete(row) {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteBrandConfig({ id: row.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 导出
    handleDownload() {
      this.initListQuery()
      DeriveBrandConfigList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导入
    handleImport() {
      // this.uploadBtnLoading = false
      // this.dialogUploadVisible = true
      this.uploadFormdata.filePath = "";
      this.$refs.uploadTemplate.handleOpen();
    },
    changeFile(i) {
      this.$set(this.uploadFormdata, 'filePath', i)
    },
    // submitFile() {
    //   this.$refs.sendUpload.validate(valid => {
    //     if (valid) {
    //       this.uploadBtnLoading = true
    //       ImportBrandConfig(this.uploadFormdata).then(response => {
    //         if (response.data.res_status_code == 0) {
    //           this.$message({
    //             type: 'success',
    //             message: '导入成功'
    //           })
    //           this.uploadBtnLoading = false
    //           this.dialogUploadVisible = false
    //           this.getList()
    //         } else {
    //           this.uploadBtnLoading = false
    //           this.$message({
    //             type: 'error',
    //             message: response.data.res_message
    //           })
    //         }
    //       })
    //     } else {
    //       return false
    //     }
    //   })
    // },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields();
      this.$set(this.listQuery, 'effectiveDate', '');
      this.$set(this.listQuery, 'expireDate', '');
      this.$set(this.listQuery, 'remark', '');
      this.handleFilter()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime,
    submitFile(path) {
      this.uploadFormdata.filePath = path;
      ImportBrandConfig(this.uploadFormdata)
        .then(res => {
          if (res.data.res_status_code == 0) {
            if (res.data.res_message) {
              this.$message({
                type: "warning",
                message: res.data.res_message
              });
            } else {
              this.getList()
              this.$message({
                type: "success",
                message: "导入成功"
              });
            }
            this.$refs.uploadTemplate.handleClose();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading();
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading();
        });
    },
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
/deep/ input[type="number"]{
  -moz-appearance: textfield;
}
</style>
