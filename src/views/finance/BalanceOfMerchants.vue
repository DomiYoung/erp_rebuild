<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.nc_customer" placeholder="客商名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.from_company" clearable filterable placeholder="选择应付公司" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in companyList" :key="'1'+item.code" :label="item.name" :value="item.nc_customer_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.to_company" clearable filterable placeholder="选择应收公司" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in companyList" :key="'2'+item.code" :label="item.name" :value="item.nc_customer_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.status" filterable placeholder="状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-date-picker
        v-trim v-model="value1"
        type="daterange"
        unlink-panels
        value-format="yyyy-MM-dd"
        range-separator="至"
        style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;"
        start-placeholder="上传时间始"
        end-placeholder="上传时间止"/>
      <el-input v-trim v-model="listQuery.upload_user_name" placeholder="上传人" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleAdd">上传</el-button>
      <el-button v-waves :disabled="!djFlag" class="filter-item" type="primary" icon="el-icon-sort" @click="handleChange">结转</el-button>
      <el-button v-waves :disabled="!djFlag" class="filter-item" type="danger" icon="el-icon-delete" @click="handleDelete">删除</el-button>
      <el-button v-waves :disabled="!packFlag" class="filter-item" type="danger" icon="el-icon-position" @click="handlePack">打包</el-button>
      <el-button v-waves :disabled="!pushFlag" class="filter-item" type="primary" icon="el-icon-position" @click="handlePushSong">推送</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="40"/>
      <el-table-column label="店铺" width="250" sortable="custom" prop="nc_shop_name" align="left">
        <template slot-scope="scope">
          <span>【{{ scope.row.nc_shop_no }}】{{ scope.row.nc_shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客商" width="250" sortable="custom" prop="nc_customer_name" align="left">
        <template slot-scope="scope">
          <span>【{{ scope.row.nc_customer_no }}】{{ scope.row.nc_customer_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结转金额" width="120" sortable="custom" prop="amount" align="right">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.ybcurrcode" type="success" size="mini">{{ scope.row.ybcurrcode }}</el-tag>
          <span>{{ amountFormat(scope.row.amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="进项单据号" width="160" sortable="custom" prop="add_sourcecode" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.add_sourcecode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="出项单据号" width="160" sortable="custom" prop="minu_sourcecode" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.minu_sourcecode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="进项状态" width="100" sortable="custom" prop="add_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.add_status=='0'" type="primary">待结转</el-tag>
          <el-tag v-if="scope.row.add_status=='1'" type="primary">待推送</el-tag>
          <el-tag v-if="scope.row.add_status=='2'" type="success">已推送</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="出项状态" width="100" sortable="custom" prop="minu_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.minu_status=='0'" type="primary">待结转</el-tag>
          <el-tag v-if="scope.row.minu_status=='1'" type="primary">待推送</el-tag>
          <el-tag v-if="scope.row.minu_status=='2'" type="success">已推送</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="应付公司=>应收公司" width="350" sortable="custom" prop="from_company" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.from_company_name }}</span>
          <i v-if="scope.row.from_company_name" class="el-icon-d-arrow-right"></i>
          <span>{{ scope.row.to_company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="渠道" width="60" sortable="custom" prop="channel" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.channel }}</span>
        </template>
      </el-table-column>
      <el-table-column label="单据日期" width="120" sortable="custom" prop="createdate" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.createdate }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="上传人" width="80" sortable="custom" prop="upload_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.upload_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="上传时间" width="130" sortable="custom" prop="upload_time" align="left"/>
    </el-table>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" title="上传" width="55%">
      <div style="min-height:300px">
        <el-form class="ruleFormRemark" label-position="right" label-width="120px">
          <el-form-item label="下载模板">
            <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传">
            <UploadFile v-if="dialogFormVisible" id="logo" :files="file_path" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
          </el-form-item>
        </el-form>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible1" :append-to-body="true" :close-on-click-modal="false" title="结转" width="40%">
      <el-form ref="ruleFormCheck" :model="ruleFormCheck" :rules="rulesruleFormCheck" class="ruleFormRemark" label-position="right" label-width="120px">
        <el-form-item label="应付公司" prop="from_company">
          <el-select v-trim v-model="ruleFormCheck.from_company" clearable filterable placeholder="应付公司" style="width: 100%;">
            <el-option v-for="item in companyList" :key="'3'+item.code" :label="item.name" :value="item.nc_customer_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="应收公司" prop="to_company">
          <el-select v-trim v-model="ruleFormCheck.to_company" clearable filterable placeholder="应收公司" style="width: 100%;">
            <el-option v-for="item in companyList" :key="'4'+item.code" :label="item.name" :value="item.nc_customer_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="结转时间" prop="createdate">
          <el-date-picker v-trim v-model="ruleFormCheck.createdate" type="date" placeholder="结转时间" value-format="yyyy-MM-dd" style="width: 100%;"/>
        </el-form-item>
        <el-form-item label="币种" prop="ybcurrcode">
          <el-select v-trim v-model="ruleFormCheck.ybcurrcode" clearable filterable placeholder="币种" style="width: 100%;">
            <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="渠道" prop="channel">
          <el-input v-trim v-model="ruleFormCheck.channel" type="text" placeholder="渠道"/>
        </el-form-item>
        <el-form-item label="结转类型" prop="forward_type">
          <el-select v-trim v-model="ruleFormCheck.forward_type" clearable filterable placeholder="结转类型" style="width: 100%;">
            <el-option v-for="item in forwardTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">关闭</el-button>
        <el-button :disabled="!isCanSave?false:true" type="primary" @click="submitSubmit()">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetShopCarryForWardList,
  UploadForWardExcel,
  GetInternalCompany,
  CreateShopCarryPostRec,
  DeleteShopCarryPostRec,
  PushShopCarryForWard, // 推送接口
  PackageShopCarryForWard // 客商余额打包
} from '@/api/finance'
import { GetShopByUser, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
export default {
  name: 'BalanceOfMerchants',
  components: { Pagination, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      pushFlag: false, // false不能进行推送
      packFlag: false, // false不能进行打包
      djFlag: false, // 结转和删除
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 500,
        page_no: 1,
        order_by: '',
        direction: '',
        status: -1
      }, // 搜索条件
      list: [],
      shopList: [],
      companyList: [],
      type: 'create',
      dialogFormVisible: false,
      dialogFormVisible1: false,
      formdata: {},
      rules: {},
      file_path: '',
      status: [
        { label: '状态(全部)', value: -1 },
        { label: '待结转', value: 0 },
        { label: '待推送', value: 1 },
        { label: '已推送', value: 2 }
      ],
      multipleSelection: [],
      ruleFormCheck: {},
      rulesruleFormCheck: {
        from_company: [
          { required: true, message: '请选择应付公司', trigger: 'change' }
        ],
        to_company: [
          { required: true, message: '请选择应收公司', trigger: 'change' }
        ],
        createdate: [
          { required: true, message: '请填写结转时间', trigger: 'change' }
        ],
        ybcurrcode: [
          { required: true, message: '请选择币种', trigger: 'change' }
        ],
        channel: [{ required: true, message: '请填写渠道', trigger: 'change' }],
        forward_type: [{ required: true, message: '请选择结转类型', trigger: 'change' }]
      },
      currencyList: [],
      forwardTypeList: [],
      value1: [parseTime(new Date(new Date().getTime() - 3600 * 1000 * 24 * 30), '{y}-{m}-{d}'), parseTime(new Date(), '{y}-{m}-{d}')],
      isCanSave: false,
      exampleFile:
       process.env.BASE_CDN_API + '/erpapi/Uploads/20200416/店铺客商余额结转模板(1)_b52d1a4e-5a78-49a6-878b-b75c9b294112.xlsx'
    }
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
      var query = Object.assign({}, this.listQuery) // copy obj
      if (this.value1 && this.value1.length > 0) {
        const s = this.value1[0]
        const t = this.value1[1]
        query.upload_time_from = s
        query.upload_time_to = t
      } else {
        query.upload_time_from = ''
        query.upload_time_to = ''
      }
      GetShopCarryForWardList(query).then(response => {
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
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetInternalCompany().then(response => {
        if (response.data.res_status_code == 0) {
          this.companyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'forward_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.forwardTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    changeFile(i) {
      this.file_path = i
    },
    // 新增
    handleAdd() {
      this.file_path = ''
      this.dialogFormVisible = true
    },
    submitSave() {
      UploadForWardExcel({ file_path: this.file_path }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '上传成功'
          })
          this.dialogFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitSubmit() {
      this.$refs['ruleFormCheck'].validate(valid => {
        if (valid) {
          this.$confirm('确认结转?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.isCanSave = true
              const form = Object.assign({}, this.ruleFormCheck)
              const rec_ids = []
              this.multipleSelection.forEach(element => {
                rec_ids.push(element.id)
              })
              form.rec_ids = rec_ids
              CreateShopCarryPostRec(form).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '结转成功'
                  })
                  this.dialogFormVisible1 = false
                  this.getList()
                  this.isCanSave = false
                } else {
                  this.isCanSave = false
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消操作'
              })
            })
        } else {
          return false
        }
      })
    },
    handleDelete() {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const rec_ids = []
          this.multipleSelection.forEach(element => {
            rec_ids.push(element.id)
          })
          DeleteShopCarryPostRec({ rec_ids: rec_ids }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 审核多选
    handleSelectionChange(val) {
      this.multipleSelection = val
      if (this.multipleSelection.length > 0) {
        this.pushFlag = this.multipleSelection.every(item => {
          return item.add_status == '1' || item.minu_status == '1'
        })
        this.packFlag = this.multipleSelection.every(item => {
          return !(item.add_status == '2' && item.minu_status == '2')
        })
        this.djFlag = this.multipleSelection.every(item => {
          return item.add_status == '0'
        })
      } else {
        this.pushFlag = false
        this.packFlag = false
        this.djFlag = false
      }
    },
    handleChange() {
      this.dialogFormVisible1 = true
      this.$set(this.ruleFormCheck, 'from_company', this.companyList[0].nc_customer_no)
      this.$set(this.ruleFormCheck, 'to_company', this.companyList[0].nc_customer_no)
      this.$set(this.ruleFormCheck, 'ybcurrcode', this.currencyList[0].value)
    },
    // 推送按钮
    handlePushSong() {
      this.$confirm('确认推送', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            instance.confirmButtonText = '执行中...'
            const minu_add_list = (this.multipleSelection.map(item => {
              return item.minu_sourcecode + ',' + item.add_sourcecode
            })).join(',')
            PushShopCarryForWard({
              minu_add_list
            }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '推送成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {

      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },
    // 打包按钮
    handlePack() {
      this.$confirm('确认打包', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            instance.confirmButtonText = '执行中...'
            const idList = []
            this.multipleSelection.forEach(item => {
              idList.push(item.id)
            })
            PackageShopCarryForWard({ idList: idList }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '打包成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {

      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },
    parseTime(row, column) {
      if (column.property == 'upload_time') return parseTime(row.upload_time)
    },
    amountFormat
  }
}
// {"search":[{"type":"input","placeholder":"客商名称","model":"nc_customer","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"店铺名称","model":"nc_shop_no","data":"shopList","func":"GetShopByUser","label":"shop_name","value":"shop_no"},{"type":"select","placeholder":"选择结转公司","model":"from_company","data":"companyList","label":"label","value":"value","func":"GetBaseDataByCodetype"}],"add":{"show":true,"link":""},"table":[{"label":"店铺","prop":"nc_shop_name","type":"text","content":"nc_shop_name"},{"label":"客商","prop":"nc_customer_name","type":"text","content":"nc_customer_name"},{"label":"结转金额","prop":"amount","content":"amount","type":"text"},{"label":"状态","prop":"status","type":"tag","content":"status","enum":[{"type":"primary","status_code":"0","status":"待结转"},{"type":"primary","status_code":"1","status":"待推送"},{"type":"success","status_code":"2","status":"已推送"}]},{"label":"结转公司","prop":"from_company","content":"from_company","type":"text"},{"label":"上传人","prop":"upload_user_name","content":"upload_user_name","type":"text"},{"label":"上传时间","prop":"upload_time","content":"upload_time","type":"time"}],"name":"balanceOfMerchants","file":"finance","pagesize":"50","port":"GetShopCarryForWardList","iscontextmenu":false,"isCustomize":false}
</script>

