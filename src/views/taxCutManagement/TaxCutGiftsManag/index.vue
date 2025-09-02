<!-- 赠品管理 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.complimentary" clearable filterable placeholder="是否品牌赠送" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in combinedStateList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_codes" clearable filterable multiple collapse-tags placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-input v-trim v-model="listQuery.goods_name_or_wdt_spec_no" placeholder="商品名称/编号" clearable filterable style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.onsale">是否正装售卖</el-checkbox>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleAdd">同步商品</el-button>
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
      :height="height-50"
      class="tableStyle2"
      border
      stripe
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @current-change="handleCurrentChange">
      <el-table-column
        label=" "
        align="center"
        width="50">
        <template slot-scope="scope">
          <span v-if="scope.row.is_select" class="el-icon-caret-right" style="font-size:16px;color:#F59A23"></span>
          <span v-else>{{ (listQuery.page_no - 1) * listQuery.page_size + scope.$index + 1 }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" min-width="200">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="标记" width="120" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.tag_names }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否有正装售卖" width="150" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.onsale ? '是' : '否' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否品牌方赠送" width="150" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.complimentary ? '是' : '否' }}</span>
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
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="赠品导入">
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
    <!-- 编辑 -->
    <el-dialog :visible.sync="dialogEditVisible" :close-on-click-modal="false" :append-to-body="true" title="赠品" width="600px">
      <el-form ref="editSend" :model="editFormdata" :rules="editFormRules" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="商品标签" prop="tag_list">
              <span style="color:#7F7F7F;text-decoration:underline;cursor:pointer;" @click="handleChangeTag">选择标签</span>
              <el-tag
                v-for="item in editFormdata.tag_list"
                :key="item.id"
                :type="item.type"
                :is-select="item.isSelect ? 'plain' : 'dark'"
                class="tag"
                closable
                size="medium"
                @close="handleClose(item)">
                {{ item.name }}
              </el-tag>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="旺店通商品编码" prop="wdt_spec_no">
              <el-input v-trim v-model="editFormdata.wdt_spec_no" @input="handleGoodsBlur" @keyup.enter.native="handleGoodsBlur"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="商品名称" prop="goods_name">
              <span>{{ editFormdata.goods_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="是否有正装售卖" prop="onsale">
              <el-switch
                v-trim
                v-model="editFormdata.onsale"
                active-color="#13ce66"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="是否品牌配赠" prop="complimentary">
              <el-switch
                v-trim
                v-model="editFormdata.complimentary"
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
    <!-- 选择标签 -->
    <el-dialog :visible.sync="dialogTagVisible" :close-on-click-modal="false" :append-to-body="true" title="选择标签" width="500px">
      <el-form ref="tagSend" :model="tagFormdata" :rules="tagFormRules" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="24">
            <div style="margin-bottom: 10px;">已{{ totalTag }}标签，最多2个标签</div>
            <el-tag
              v-for="item in tagFormdata.tag_list"
              :key="item.label"
              :type="item.type"
              :effect="item.isSelect ? 'dark' : 'plain'"
              class="tag"
              size="medium"
              @click="handleTagClick(item)">
              {{ item.name }}
            </el-tag>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTagVisible = false">取消</el-button>
        <el-button :loading="tagbtnLoading" type="primary" @click="submitTag()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetProductBySpecNo } from '@/api/eeTaxCut/taxCutBomManag'
import { GetTagedProduct, ExportTagedProduct, AddTagedProduct, UpdateTagedProduct, GetProductTag, pushTagedProduct } from '@/api/eeTaxCut/taxCutGiftsManag'
import { GetBaseDataByCodetype, GetShopByUser, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import _ from 'lodash'
export default {
  name: 'TaxCutGiftsManag',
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
      exampleFile: process.env.BASE_Download_API + '/Templates/赠品管理上传模板.xlsx',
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
        tag_list: [],
        wdt_spec_no: '',
        complimentary: false,
        onsale: false
      },
      editFormRules: {
        wdt_spec_no: [{ required: true, message: '请输入旺店通商品编码', trigger: 'blur' }],
        tag_list: [{ required: true, message: '请选择商品标签', trigger: 'change' }]
      },
      submitApiType: {
        create: AddTagedProduct,
        edit: UpdateTagedProduct
      },
      dialogTagVisible: false,
      tagbtnLoading: false,
      tagFormdata: {},
      tagFormRules: {},
      totalTag: 0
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
      GetTagedProduct(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: 'complimentary' }).then(response => {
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
      GetProductTag().then(response => {
        if (response.data.res_status_code == 0) {
          response.data.res_content.data_list.forEach(item => {
            item.isSelect = false
          })
          this.tagFormdata.tag_list = response.data.res_content.data_list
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
          this.$set(this.editFormdata, 'wdt_spec_no', res.data.res_content.wdt_spec_no)
        } else {
          this.$set(this.editFormdata, 'goods_name', '')
          // this.$set(this.editFormdata, 'wdt_spec_no', '');
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }, 700),
    // 旺店通编码查询商品
    handleGoodsBlur() {
      if (this.editFormdata.wdt_spec_no == '') return
      this.handleGetGoodToNo(this.editFormdata.wdt_spec_no)
    },
    // restform
    handleResetForm() {
      this.$set(this.editFormdata, 'goods_name', '')
      this.$set(this.editFormdata, 'wdt_spec_no', '')
      this.$set(this.editFormdata, 'tag_list', [])
      this.$set(this.editFormdata, 'complimentary', false)
      this.$set(this.editFormdata, 'onsale', false)
      this.$nextTick(() => {
        this.$refs['editSend'].clearValidate()
      })
    },
    // 选择tag dialog
    handleChangeTag() {
      this.dialogTagVisible = true
      // 先清空所有tag的选中状态
      this.tagFormdata.tag_list.forEach(tag => {
        this.$set(tag, 'isSelect', false)
      })
      // 如果是编辑，选中已经选择的标签
      this.editFormdata.tag_list.forEach(item => {
        this.tagFormdata.tag_list.forEach(tag => {
          if (item.id == tag.id) {
            this.$set(tag, 'isSelect', true)
          }
        })
      })
      this.$forceUpdate()
    },
    // tag click
    handleTagClick(val) {
      this.totalTag = 0
      this.tagFormdata.tag_list.forEach(item => {
        if (item.mutex_tag_names && val.name == item.mutex_tag_names) {
          this.$set(item, 'isSelect', false)
        }
      })
      this.$set(val, 'isSelect', !val.isSelect)
      this.tagFormdata.tag_list.map(item => {
        if (item.isSelect) {
          this.totalTag += 1
        }
      })
      this.$forceUpdate()
    },
    // 确定tag
    submitTag() {
      this.$set(this.editFormdata, 'tag_list', [])
      this.tagFormdata.tag_list.forEach(item => {
        if (item.isSelect) {
          this.editFormdata.tag_list.push(item)
        }
      })
      this.dialogTagVisible = false
    },
    handleClose(tag) {
      this.editFormdata.tag_list.splice(this.editFormdata.tag_list.indexOf(tag), 1)
      this.$forceUpdate()
    },
    handleAdd() {
      this.type = 'create'
      this.dialogEditVisible = true
      this.editbtnLoading = false
      this.handleResetForm()
    },
    handleEdit(row) {
      this.type = 'edit'
      this.dialogEditVisible = true
      this.editFormdata = _.cloneDeep(row)
      this.editFormdata.main_good_id = []
      this.editFormdata.tag_list = []
      this.editFormdata.product_tags.forEach(item => {
        item.name = item.tag_name
        item.id = item.tag_id
        this.editFormdata.tag_list.push(item)
      })
      this.$nextTick(() => {
        this.$refs['editSend'].clearValidate()
      })
    },
    submitEdit() {
      this.$refs['editSend'].validate(valid => {
        if (valid) {
          const formdata = _.cloneDeep(this.editFormdata)
          if (formdata.goods_name === '') {
            return this.$message({
              type: 'error',
              message: '请填写正确的旺店通商品编码！'
            })
          }
          if (formdata.tag_list.length === 0) {
            return this.$message({
              type: 'error',
              message: '请选择标签！'
            })
          }
          formdata.tag_id_list = []
          formdata.tag_list.forEach(item => {
            formdata.tag_id_list.push(item.id)
          })
          this.editbtnLoading = true
          this.submitApiType[this.type](formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.getList()
              this.$confirm('打标添加成功！', '提示', {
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
            } else if (res.data.res_status_code == 4006) {
              this.$confirm('已存在数据表中，需要覆盖吗？', '提示', {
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
    handleDownLoad() {
      this.downloadBtnLoading = true
      ExportTagedProduct(this.listQuery).then(res => {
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
          pushTagedProduct(this.formdata).then(response => {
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
                message: response.data.res_message
              })
            }
            this.btnLoading = false
          })
        } else {
          return false
        }
      })
    },
    handleCurrentChange(row) {
      this.list.forEach(item => {
        this.$set(item, 'is_select', false)
      })
      this.$set(row, 'is_select', true)
      this.$refs.table.toggleRowSelection(row)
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
.tag {
  cursor: pointer;
  margin-right: 10px;
}
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>
