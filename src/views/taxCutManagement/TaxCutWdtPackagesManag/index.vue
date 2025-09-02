<!-- 旺店通组合装 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.process_state" clearable filterable placeholder="处理状态" style="width: 110px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in processStateList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.combined_state" clearable filterable placeholder="组合装状态" style="width: 110px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in combinedStateList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_codes" clearable filterable multiple collapse-tags placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
          <el-select v-trim v-model="listQuery.shop_nos" clearable filterable multiple collapse-tags placeholder="店铺名称" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-input v-trim v-model="listQuery.suite_no_or_suite_name" placeholder="组合装名称/编号" clearable filterable style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="商品名称/编号" clearable filterable style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.no_df" :true-label="1" :false-label="0" style="margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter">不看代发</el-checkbox>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button icon="el-icon-refresh" class="filter-item" type="primary" @click="handleSync">同步组合装</el-button>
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
      class="tableStyle2"
      :row-key="getRowKey"
      border 
      stripe
      :tree-props="{children: 'specs_list'}" 
fit
      highlight-current-row
      default-expand-all
      :height="height-50"
      style="width: 100%;" 
      header-cell-class-name="headerstyle2" 
      @row-contextmenu="openMenu" 
      :row-class-name="addclass" 
      @row-click="openMenu">
      <!-- <el-table-column
        label="序号"
        type="index"
        width="50">
        <template slot-scope="scope">
          <span v-if="scope.row.is_main===undefined">{{ (listQuery.page_no - 1) * listQuery.page_size + scope.$index + 1 }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="商品编码" width="150" align="left">
        <template slot="header" slot-scope="scope">
          <svg v-if="isExpand" t="1614066472745" class="icon pointer expand is_expand" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1685" width="16" height="16" @click="handleExpand"><path d="M880 768a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H144a16 16 0 0 1-16-16v-32a16 16 0 0 1 16-16h736z m-239.04-339.904l3.52 2.624 80 80 80-80c6.4-5.568 16-5.568 21.952 0.448l22.848 22.784a15.936 15.936 0 0 1 2.624 19.328l-2.624 3.456-113.28 112.832a18.24 18.24 0 0 1-23.936 0L598.848 476.352a15.936 15.936 0 0 1-2.688-19.328l2.688-3.456 22.784-22.848a15.936 15.936 0 0 1 19.328-2.624zM500.736 480c6.208 0 11.264 7.168 11.264 16v32c0 8.832-5.12 16-11.264 16H139.264C133.12 544 128 536.832 128 528v-32c0-8.832 5.12-16 11.264-16h361.472zM880 192a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H144A16 16 0 0 1 128 240v-32A16 16 0 0 1 144 192h736z" p-id="1686" fill="#6a919d"/></svg>
          <svg v-else t="1614066496511" class="icon pointer expand" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1954" width="16" height="16" @click="handleExpand"><path d="M926.208 200.704H97.792c-10.752-0.512-19.456-4.096-26.112-10.752-6.656-6.656-10.24-15.36-10.24-25.6s3.072-18.944 10.24-25.6c6.656-6.656 15.36-10.24 26.112-10.24h827.904c10.24 0 18.432 3.584 25.6 10.24s10.752 15.36 10.752 25.6-3.584 18.944-10.752 25.6c-6.656 6.144-15.36 9.728-25.088 10.752zM97.792 823.296h824.832c10.24 0 18.432 3.584 25.6 10.24s10.752 15.36 10.752 25.6-3.584 18.944-10.752 25.6c-7.168 6.656-15.36 10.24-25.6 10.752H97.792c-10.752-0.512-19.456-4.096-26.112-10.752-6.656-6.656-10.24-15.36-10.24-25.6s3.072-18.944 10.24-25.6c7.168-6.656 15.872-10.24 26.112-10.24z m2.048-377.856h565.248c10.24 0 18.432 3.584 25.6 10.24s10.752 15.36 10.752 25.6-3.584 18.944-10.752 25.6c-7.168 6.656-15.36 10.24-25.6 10.752H99.84c-10.752-0.512-19.456-4.096-26.112-10.752-6.656-6.656-10.24-15.36-10.24-25.6s3.072-18.944 10.24-25.6c7.168-6.656 15.36-10.24 26.112-10.24z m728.064 168.96c-7.168 6.656-15.872 10.24-25.6 10.24s-17.92-3.584-25.6-10.752c-7.168-7.168-10.752-15.872-10.752-25.088 0-9.216 3.584-17.408 10.752-25.088l95.232-94.208-93.184-89.088c-7.168-6.656-11.264-14.848-11.264-24.576-0.512-9.728 3.072-17.92 10.24-25.6 7.168-7.168 15.36-11.264 25.088-11.264 9.728-0.512 17.92 3.072 25.6 9.728l120.832 114.176c7.168 7.168 10.752 15.872 10.752 26.112s-3.584 18.432-10.24 26.112L827.904 614.4z" p-id="1955" fill="#6a919d"/></svg>
          <span>商品编码</span>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" type="" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name != '无' ? scope.row.brand_name : '' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" type="" align="left" min-width="200">
        <template slot-scope="scope">
          <div style="display:inline-block;width:88%">
            <span v-if="scope.row.is_main" class="id_main_goods">正</span>
            {{ scope.row.goods_name }}
          </div>
          <el-button v-if="scope.row.goods_no" class="formal" @click="updateMainFlag(scope.row)">{{ scope.row.is_main?'取消正装' : '设置正装' }}</el-button>
        </template>
      </el-table-column>
      <el-table-column label="店铺名称" type="" width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_nos == '-1' ? '(异常) ' + scope.row.remark : scope.row.shop_names }}</span>
        </template>
      </el-table-column>
      <el-table-column label="固定售价" type="" width="70" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.fixed_price ? amountFormat(scope.row.fixed_price) : '' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="金额占比" type="" width="70" align="right">
        <template slot-scope="scope">
          <!-- <span>{{ amountFormat(scope.row.ratio) }}</span> -->
          <span>{{ scope.row.ratio ? amountFormat(scope.row.ratio) : '' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="组合件数" type="" width="70" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="处理状态" type="" width="100" align="center">
        <template slot-scope="scope">
          <tag v-if="scope.row.process_state == '未处理'" :scene="'await'">{{ scope.row.process_state }}</tag>
          <tag v-if="scope.row.process_state == '已处理'" :scene="'success'">{{ scope.row.process_state }}</tag>
        </template>
      </el-table-column>
      <el-table-column label="组合装状态" type="" width="100" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.combined_state == 1" type="success">正常</el-tag>
          <el-tag v-if="scope.row.combined_state == 0" type="danger">停用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="备注" type="" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" type="" width="80" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" type="" width="130" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd }}</span>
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
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="账单导入">
      <el-form ref="uploadSend" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>通用模板</a>
        </el-form-item>
        <el-form-item label="选择结算客户" prop="account_no">
          <el-select v-trim v-model="formdata.account_no" class="filter-item " style="width: 200px;" filterable clearable placeholder="结算客户">
            <el-option v-for="item in []" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="选择结算账期" prop="settlement_period">
          <el-date-picker
            v-trim
            v-model="formdata.settlement_period"
            style="width: 200px;"
            type="month"
            placeholder="选择月"/>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 编辑 -->
    <el-dialog :title="type == 'edit' ? '修改组合装' : '同步组合装'" :visible.sync="dialogEditVisible" :close-on-click-modal="false" :append-to-body="true" width="400">
      <el-form ref="editSend" :model="editFormdata" :rules="editFormRules" label-position="right" label-width="110px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="旺店通商品编码" prop="wdt_spec_no">
              <el-input v-trim v-model="editFormdata.wdt_spec_no" :disabled ="type == 'edit'" clearable @change="onChange"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="商品名称" prop="goods_name">
              <span>{{ editFormdata.goods_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="店铺名称" prop="shop_nos">
              <el-select v-trim v-model="editFormdata.shop_nos" clearable filterable multiple collapse-tags placeholder="请搜索店铺名称(可多选)" style="width:100%">
                <el-option v-for="item in shopList1" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="margin-bottom:20px;">
            <el-table v-loading="listLoading" key="2" ref="table2" :data="editFormdata.specs_list" border fit highlight-current-row header-cell-class-name="headerstyle2">
              <el-table-column
                label=" "
                type="index"
                align="center"
                width="30"/>
              <el-table-column label="商品编码" width="150" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.wdt_spec_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="商品名称" align="left" min-width="200">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="固定售价" width="70" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.fixed_price) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="数量" width="70" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="设主商品" width="70" align="center">
                <template slot-scope="scope">
                  <el-checkbox v-trim v-model="scope.row.is_main"/>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark" label-width="40px">
              <el-input v-trim v-model="editFormdata.remark"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="停用" prop="combined_state" label-width="40px">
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
import { GetWdtGoodsSuites, GetWdtGoodsSuitesNameOrNo, ExportWdtGoodsSuites, UpdateWdtGoodsSuite, SyncSuiteBySuiteNo, UpdateMainFlag } from '@/api/eeTaxCut/taxCutWdtPackagesManag'
import { GetBaseDataByCodetype, GetShopByUser, GetBrandList, GetShopList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import _ from 'lodash'
export default {
  name: 'TaxCutWdtPackagesManag',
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
      exampleFile: '',
      btnLoading: false,
      dialogUploadVisible: false,
      formdata: {},
      formRules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      multipleSelection: [],
      combinedStateList: [], // 组合装状态
      processStateList: [], // 处理状态
      goodsList: [],
      brandList: [],
      downloadBtnLoading: false,
      dialogEditVisible: false,
      editbtnLoading: false,
      editFormdata: {
        specs_list: [],
        remark: '',
        combined_state: '1',
        shop_nos: []
      },
      editFormRules: {
        shop_nos: [{ required: true, message: '请搜索店铺名称', trigger: ['blur', 'change'] }]
      },
      type: 'sync',
      shopList: [{ shop_name: '异常店铺', shop_no: '-1' }],
      shopList1: [],
      id: null,
      scroll: false,
      isExpand: true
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
      return new Promise((resolve, reject) => {
        this.isExpand = true
        this.listLoading = true
        GetWdtGoodsSuites(this.listQuery).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            resolve()
            this.list = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
            // this.list.forEach(item =>{
            //   item.specs_list.forEach( value =>{
            //     console.log(item.wdt_spec_no,value.id);
            //   })
            // })
            this.finished = true
            if (this.$refs.table && !this.scroll) {
              this.$refs.table.bodyWrapper.scrollTop = 0
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message, duration: '5000'
            })
          }
        })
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
      // 组合装状态
      GetBaseDataByCodetype({ codetype: 'process_state' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.processStateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 店铺
      GetShopList({ codetype: 'combined_state' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = [...this.shopList, ...response.data.res_content]
          this.shopList1 = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌
      GetBrandList({ is_use: false }).then(response => {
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
    handleEdit(row) {
      this.type = 'edit'
      this.dialogEditVisible = true
      this.editFormdata = _.cloneDeep(row)
      this.editFormdata.main_good_id = []
      this.$nextTick(() => {
        this.editFormdata.shop_nos = this.editFormdata.shop_nos.filter(item => {
          if (item != '-1') return item
        })
      })
      if (!row.shop_nos) {
        this.editFormdata.shop_nos = []
        this.$nextTick(() => {
          this.$refs['editSend'].clearValidate()
        })
      } else {
        this.editFormdata.shop_nos = row.shop_nos.split(',')
      }
    },
    addclass({ row }) {
      if (row.id === this.id) {
        return 'current-row'
      } else {
        return ''
      }
    },
    // 更新主商品标志
    updateMainFlag(row) {
      this.id = row.id
      this.scroll = true
      UpdateMainFlag({ id: row.id, is_main: !row.is_main }).then(async response => {
        if (response.data.res_status_code == 0) {
          await this.getList()
          if (this.finished) {
            this.scroll = false
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    // 同步组合装
    handleSync() {
      this.dialogEditVisible = true
      this.type = 'sync'
      this.$nextTick(() => {
        this.$refs['editSend'].resetFields()
        this.editFormdata = {}
        this.editFormdata.main_good_id = []
      })
    },
    onChange(val) {
      if (!val) {
        this.$refs['editSend'].resetFields()
        this.editFormdata = {}
        return
      }
      SyncSuiteBySuiteNo({ suite_no: val }).then(response => {
        if (response.data.res_status_code == 0) {
          this.editFormdata = response.data.res_content
          this.editFormdata.specs_list = response.data.res_content.specs_list
          this.editFormdata.main_good_id = []
          if (!response.data.res_content.shop_nos) {
            this.editFormdata.shop_nos = []
            this.$nextTick(() => {
              this.$refs['editSend'].clearValidate()
            })
          } else {
            this.editFormdata.shop_nos = response.data.res_content.shop_nos.split(',')
            this.editFormdata.shop_nos = this.editFormdata.shop_nos.filter(item => {
              if (item != '-1') return item
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitEdit() {
      this.$refs['editSend'].validate(valid => {
        if (valid) {
          this.editFormdata.specs_list.forEach(good => {
            if (good.is_main) {
              this.editFormdata.main_good_id.push(good.id)
              this.editFormdata.main_good_id = [...new Set(this.editFormdata.main_good_id)]
            }
          })
          const words = this.type == 'edit' ? '修改' : '同步'
          this.$confirm('确定' + words + '后，商品数据将按新的逻辑进行计算！', '提示', {
            distinguishCancelAndClose: true,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            beforeClose: (action, instance, done) => {
              if (action === 'confirm') {
                instance.confirmButtonLoading = true
                UpdateWdtGoodsSuite(this.editFormdata).then(res => {
                  if (res.data.res_status_code == 0) {
                    this.$message({
                      type: 'success',
                      message: '保存成功'
                    })
                    done()
                    if (this.type == 'sync') {
                      this.listQuery = Object.assign(this.listQuery, { page_no: 1 })
                    }
                    this.getList()
                    this.dialogEditVisible = false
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
          }).catch((action) => {
            // console.log(a)
            // this.$message({
            //   type: 'info',
            //   message: '已取消操作'
            // });
          })
        } else {
          return false
        }
      })
    },
    handleDownLoad() {
      this.downloadBtnLoading = true
      ExportWdtGoodsSuites(this.listQuery).then(res => {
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
      this.formdata.file_path = i
    },
    // 提交导入
    submitFile() {
      this.$refs['uploadSend'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          ImportAgencyBillMonthDeatil(this.formdata).then(response => {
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    getRowKey(row) {
      return row.suite_id + "'" + row.wdt_spec_no + "'" + row.id
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.table.setCurrentRow(row)
      this.activeTableRow = row
    },
    parseTime,
    amountFormat,
    // 是否展开table(展开与折叠切换)
    handleExpand() {
      this.isExpand = !this.isExpand
      this.$nextTick(() => {
        this.forArr(this.list, this.isExpand)
      })
    },
    // 遍历
    forArr(arr, isExpand) {
      arr.forEach(i => {
        this.$refs.table.toggleRowExpansion(i, isExpand)
        if (i.children) {
          this.forArr(i.children, isExpand)
        }
      })
    }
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
 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
.formal.el-button{
  opacity: 0;
  border: none !important;
  background: none !important;
  padding: 5px 5px;
  position: absolute;
  right: 0;
  top: 0;
  // bottom: 0;
}
/deep/{
  .el-table .cell{
    position: relative;
  }
  .el-table__row:hover .formal.el-button{
    opacity: 1;
  }
  .el-dialog__body{
    padding: 10px 30px;
  }
  .expand{
    vertical-align: middle;
    margin-right: 2px;
  }
  .is_expand{
    transform: scale(1.2);
  }
}
</style>
