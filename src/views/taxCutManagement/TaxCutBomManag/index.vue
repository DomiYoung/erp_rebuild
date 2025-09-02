<!-- BOM物料清单 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.combined_state" clearable filterable placeholder="状态" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in combinedStateList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_codes" clearable filterable multiple collapse-tags placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-input v-trim v-model="listQuery.wdt_spec_no_or_good_name" placeholder="商品名称/编号" clearable filterable style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter"/>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">添加组合装</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>
          <el-button :loading="downloadBtnLoading" class="filter-item" icon="el-icon-download" type="primary" @click="handleDownLoad">导出</el-button>
        </div>
        <div slot="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :tree-props="{children: 'detail_list'}"
      :height="height-50"
      class="tableStyle2"
      border
      stripe
      fit
      highlight-current-row
      row-key="fake_id"
      default-expand-all
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @selection-change="handleSelectionChange">
      <!-- <el-table-column
        label="序号"
        type="index"
        width="50">
        <template slot-scope="scope">
          <span>{{ (listQuery.page_no - 1) * listQuery.page_size + scope.$index + 1 }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="商品编码" width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" min-width="200">
        <template slot-scope="scope">
          <span v-if="scope.row.is_main" class="id_main_goods">正</span>
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="零售价" width="70" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.retail_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="组合件数" width="70" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.combined_state == 1" type="success">正常</el-tag>
          <el-tag v-if="scope.row.combined_state == 0" type="danger">停用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="备注" width="200" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" width="80" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" width="130" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.is_main === undefined" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.is_main === undefined" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="Bom清单导入">
      <el-form ref="uploadSend" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>通用模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx, .xls'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 新增/编辑 -->
    <el-dialog :visible.sync="dialogEditVisible" :close-on-click-modal="false" :append-to-body="true" title="货品清单BOM">
      <el-form ref="editSend" :model="editFormdata" :rules="editFormRules" label-position="right" label-width="80px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="物料编码" prop="wdt_spec_no">
              <el-input v-trim v-model="editFormdata.wdt_spec_no" @input.native="handleGoodsBlur" @keyup.enter.native="handleGoodsBlur"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="商品名称" prop="goods_name">
              <span>{{ editFormdata.goods_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="margin-bottom:20px;">
            <el-table v-loading="listLoading" key="2" ref="table2" :data="editFormdata.detail_list" border fit highlight-current-row header-cell-class-name="headerstyle2">
              <el-table-column
                label=" "
                type="index"
                width="30"/>
              <el-table-column label="操作" align="center" width="40">
                <template slot-scope="scope">
                  <i v-if="scope.row.type!=='add'" type="danger" class="el-icon-delete cp" style="color:#f56c6c;" @click.prevent="handleListRowDel(scope.row, scope.$index)" ></i>
                </template>
              </el-table-column>
              <el-table-column label="商品编码" width="110" align="left">
                <template slot-scope="scope">
                  <span v-if="scope.row.type!=='add'">{{ scope.row.wdt_spec_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="商品名称" align="left" min-width="200">
                <template slot-scope="scope">
                  <span v-if="scope.row.type!=='add'">{{ scope.row.goods_name }}</span>
                  <el-select
                    v-trim
                    v-else
                    v-model="currentGood"
                    :remote-method="remoteMethod"
                    :loading="selectLoading"
                    value-key="goods_no"
                    clearable
                    filterable
                    remote
                    placeholder="请输入商品名称/编码"
                    style="width: 100%;"
                    @change="handleGoodsChange">
                    <el-option v-for="item in goodsList" :key="item.goods_no" :label="item.goods_name" :value="item"/>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="零售价" width="70" align="right">
                <template slot-scope="scope">
                  <span v-if="scope.row.type!=='add'">{{ amountFormat(scope.row.retail_price) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="数量" width="70" align="right">
                <template slot-scope="scope">
                  <el-input v-trim v-if="scope.row.type!=='add'" v-model="scope.row.num" type="number"/>
                </template>
              </el-table-column>
              <el-table-column label="设主商品" width="70" align="center">
                <template slot-scope="scope">
                  <el-checkbox v-trim v-if="scope.row.type!=='add'" v-model="scope.row.is_main"/>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="editFormdata.remark"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="停用" prop="combined_state">
              <el-switch
                v-trim
                v-model="editFormdata.combined_state"
                :active-value="'0'"
                :inactive-value="'1'"
                active-color="#13ce66"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogEditVisible = false">取消</el-button>
        <el-button :loading="editbtnLoading" type="primary" @click="submitEdit()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetCombination, DelCombination, ExportCombination, pushCombination, GetProductBySpecNo, GetProductBySpecNoOrGoodsName, UpdateCombination, AddCombination } from '@/api/eeTaxCut/taxCutBomManag'
import { GetBaseDataByCodetype, GetShopByUser, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import _ from 'lodash'
export default {
  name: 'TaxCutBomManag',
  components: { Pagination, AdvancedSearch, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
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
        order_by: '',
        direction: '',
        daterange: []
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      action_flag: [
        { label: '全部状态', value: '' },
        { label: '停用', value: '0' },
        { label: '正常', value: '1' }
      ],
      type: 'create',
      exampleFile: process.env.BASE_Download_API + '/Templates/Bom清单上传模板.xlsx',
      btnLoading: false,
      dialogUploadVisible: false,
      formdata: { file_path: '' },
      formRules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      multipleSelection: [],
      combinedStateList: [], // 组合装状态
      goodsList: [],
      brandList: [],
      downloadBtnLoading: false,
      dialogEditVisible: false,
      editbtnLoading: false,
      editFormdata: {
        detail_list: [{ type: 'add' }],
        remark: '',
        combined_state: '1',
        wdt_spec_no: '',
        goods_name: ''
      },
      editFormRules: { wdt_spec_no: [{ required: true, message: '请输入物料编码', trigger: 'blur' }] },
      selectLoading: false,
      currentGood: '',
      submitApiType: {
        create: AddCombination,
        edit: UpdateCombination
      }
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
    // 获取列表
    getList() {
      this.listLoading = true
      GetCombination(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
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
      // 组合装状态
      GetBaseDataByCodetype({ codetype: 'combined_state' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.combinedStateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌
      GetBrandList({ brand_type: 'D' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleGetGoodToNo: _.debounce(async function(query) {
      GetProductBySpecNo({ spec_no: this.editFormdata.wdt_spec_no }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(this.editFormdata, 'goods_name', res.data.res_content.goods_name)
        } else {
          this.$set(this.editFormdata, 'goods_name', '')
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }, 700),
    handleGoodsBlur() {
      if (this.editFormdata.wdt_spec_no == '') return
      this.handleGetGoodToNo(this.editFormdata.wdt_spec_no)
    },
    handleGetGoodsList: _.debounce(async function(query) {
      GetProductBySpecNoOrGoodsName({ wdt_spec_no_or_good_name: query }).then(res => {
        if (res.data.res_status_code == 0) {
          this.loading = false
          this.goodsList = res.data.res_content.data_list
        } else {
          this.goodsList = []
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }, 700),
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        this.handleGetGoodsList(query)
      } else {
        this.goodsList = []
      }
    },
    handleGoodsChange(good) {
      const len = this.editFormdata.detail_list.length - 1
      const isExist = this.editFormdata.detail_list.some(item => item.wdt_spec_no === good.wdt_spec_no)
      if (isExist) {
        return this.$message({
          type: 'error',
          message: '此商品已存在！'
        })
      } else {
        this.editFormdata.detail_list.splice(len, 0, good)
        this.currentGood = ''
      }
    },
    handleListRowDel(row, index) {
      this.editFormdata.detail_list.splice(index, 1)
    },
    handleResetForm() {
      this.$set(this.editFormdata, 'goods_name', '')
      this.$set(this.editFormdata, 'wdt_spec_no', '')
      this.$set(this.editFormdata, 'combined_state', '1')
      this.$set(this.editFormdata, 'remark', '')
      this.$set(this.editFormdata, 'detail_list', [{ type: 'add' }])
      this.$nextTick(() => {
        this.$refs['editSend'].clearValidate()
      })
    },
    // 新增
    handleAdd() {
      this.type = 'create'
      this.dialogEditVisible = true
      this.editbtnLoading = false
      this.handleResetForm()
    },
    // 编辑
    handleEdit(row) {
      this.type = 'edit'
      this.dialogEditVisible = true
      this.editFormdata = _.cloneDeep(row)
      this.editFormdata.detail_list.push({ type: 'add' })
      this.$nextTick(() => {
        this.$refs['editSend'].clearValidate()
      })
    },
    submitEdit() {
      this.$refs['editSend'].validate(valid => {
        if (valid) {
          const formdata = _.cloneDeep(this.editFormdata)
          formdata.detail_list.pop()
          if (formdata.detail_list.length === 0) {
            return this.$message({
              type: 'error',
              message: '请选择商品！'
            })
          }
          const isNumEmpty = formdata.detail_list.some(good => !good.num) // 是否有数量没填
          const isMainGoodsEmpty = formdata.detail_list.every(good => !good.is_main) // 是否没有设置主商品
          if (isNumEmpty) {
            return this.$message({
              type: 'error',
              message: '请填写数量！'
            })
          }
          if (isMainGoodsEmpty) {
            return this.$message({
              type: 'error',
              message: '至少有一个主商品！'
            })
          }

          this.editbtnLoading = true
          this.submitApiType[this.type](formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.getList()
              this.$confirm('组合装添加成功！', '提示', {
                distinguishCancelAndClose: true,
                confirmButtonText: '继续添加',
                cancelButtonText: '取消',
                type: 'warning',
                beforeClose: (action, instance, done) => {
                  if (action === 'confirm') {
                    this.handleResetForm()
                    done()
                  } else {
                    this.getList()
                    this.dialogEditVisible = false
                    done()
                  }
                }
              }).catch((action) => {

              })
            } else if (res.data.res_status_code == 4001) {
              this.$confirm('组合装已存在！', '提示', {
                distinguishCancelAndClose: true,
                confirmButtonText: '重新添加',
                cancelButtonText: '取消',
                type: 'warning',
                beforeClose: (action, instance, done) => {
                  if (action === 'confirm') {
                    this.handleResetForm()
                    done()
                  } else {
                    done()
                  }
                }
              }).catch((action) => {

              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.editbtnLoading = false
          })
        } else {
          return false
        }
      })
    },
    // 删除
    handleDelete(row) {
      this.$confirm('确定删除?', '提示', {
        distinguishCancelAndClose: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            DelCombination({ id: row.id }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功'
                })
                done()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      })
    },
    handleDownLoad() {
      this.downloadBtnLoading = true
      ExportCombination(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.url_path)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.downloadBtnLoading = false
      })
    },
    // 导入button
    async handleImport() {
      this.dialogUploadVisible = true
      this.btnLoading = false
      await this.$nextTick()
      this.$refs.uploadSend.resetFields()
    },
    changeFile(i) {
      this.$set(this.formdata, 'file_path', i)
    },
    // 提交导入
    submitFile() {
      this.$refs['uploadSend'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          pushCombination(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.getInfo()
              this.getList()
              this.dialogUploadVisible = false
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 6000
              })
            }
            this.btnLoading = false
          })
        } else {
          return false
        }
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.table.setCurrentRow(row)
      this.activeTableRow = row
    },
    parseTime,
    amountFormat
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
.id_main_goods {
  padding: 1px;
  background: red;
  color: #fff;
  border-radius: 3px;
}
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
/deep/input[type="number"]{
  -moz-appearance: textfield;

}
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>

