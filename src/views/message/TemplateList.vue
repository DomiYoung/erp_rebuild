<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.type" clearable filterable placeholder="请选择短信类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.audit_status" clearable filterable placeholder="请选择审核状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in audit_status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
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
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="店铺名" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="模板" width="800" sortable="custom" prop="template" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.template }}</span>
        </template>
      </el-table-column>
      <el-table-column label="模板类型" sortable="custom" prop="type" align="center">
        <template slot-scope="scope">
          <span>{{ typeChange(scope.row.type) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审核状态" sortable="custom" prop="audit_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.audit_status=='1'" type="primary">未审核</el-tag>
          <el-tag v-if="scope.row.audit_status=='2'" type="success ">已审核</el-tag>
          <el-tag v-if="scope.row.audit_status=='3'" type="warning ">已拒绝</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="启用状态" sortable="custom" prop="active_flag" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.active_flag=='1'" type="success ">启用</el-tag>
          <el-tag v-if="scope.row.active_flag=='2'" type="primary">不采用</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="(activeTableRow.audit_status=='1'&&activeTableRow.type!=='3')||(activeTableRow.audit_status=='1'&&activeTableRow.type=='3'&&activeTableRow.can_audit)?false:true" size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow,'2')">
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="(activeTableRow.audit_status=='1'&&activeTableRow.type!=='3')||(activeTableRow.audit_status=='1'&&activeTableRow.type=='3'&&activeTableRow.can_audit)?false:true" size="mini" icon="el-icon-close" @click.native="handleCheck(activeTableRow,'3')">
          <span>拒绝</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.audit_status=='2'&&activeTableRow.type=='1'&&activeTableRow.active_flag=='2'?false:true" size="mini" icon="el-icon-video-play" @click.native="handleON(activeTableRow,'1')">
          <span>启用催讨</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.audit_status=='2'&&activeTableRow.type!=='1'?false:true" size="mini" icon="el-icon-chat-line-square" @click.native="handleLine(activeTableRow,'1')">
          <span>发送短信</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="编辑" width="40%">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="180px">
        <el-form-item label="店铺" prop="shop_no">
          <el-select v-trim v-model="formdata.shop_no" filterable placeholder="请选择" style="width: 100%">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-select v-trim v-model="formdata.type" placeholder="请选择" style="width: 100%">
            <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="模板" prop="template">
          <el-input v-trim v-model="formdata.template" type="textarea" placeholder="请输入申请模板"/>
          <p v-if="formdata.template&&formdata.type!=='3'" style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 注意：签名字数+模板字数+2 如果大于70会以多条短信计费,您的模板已有{{ formdata.template.length }}个字</p>
          <p v-if="formdata.template&&formdata.type=='3'" style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 注意：签名字数+模板字数+6 如果大于70会以多条短信计费,您的模板已有{{ formdata.template.length }}个字</p>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible2" :append-to-body="true" title="发送短信">
      <el-alert :closable="false" title="温馨提示" type="warning" effect="dark" description="请上传手机号（仅支持TXT类型的文件，每行一个电话号码）  点击查看范例" class="cp" show-icon @click.native="showDemo()"/>
      <UploadFile v-if="dialogFormVisible2" id="logo" :files="file_url" :accepted-files="'.txt'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button :disabled="isClick" type="primary" @click="submitSure()">确认</el-button>
      </div>

    </el-dialog>
    <el-dialog :visible.sync="demomodel" :append-to-body="true" title="范例">
      <img src="../../assets/word/Message_demo.png"/>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="demomodel = false">我知道了</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetTemplateList,
  SaveTemplate,
  ActiveTemplate,
  AuditTemplate,
  SendMessage
} from '@/api/message'
import { GetShopByUser, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'TemplateList',
  components: { Pagination, UploadFile, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:700
    }
  },
  data() {
    return {
      activeTableRow: {},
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
      shopList: [],
      typeList: [],
      audit_status: [
        { label: '未审核', value: '1' },
        { label: '已审核', value: '2' },
        { label: '已拒绝', value: '3' }
      ],
      dialogFormVisible: false,
      dialogFormVisible2: false,
      formdata: {},
      file_url: '',
      demomodel: false,
      isClick: false
    }
  },
  computed: {
    rules: function() {
      const rules = {
        shop_no: [
          {
            required: true,
            message: '请选择店铺',
            trigger: 'blur'
          }
        ],
        type: [
          {
            required: true,
            message: '请选择类型',
            trigger: 'blur'
          }
        ],
        template: [
          {
            required: true,
            message: '请输入模板',
            trigger: 'blur'
          }
        ]
      }
      return rules
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetTemplateList(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: 'sms_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.typeList = response.data.res_content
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
    typeChange(i) {
      var name = ''
      this.typeList.forEach(element => {
        if (i == element.value) {
          name = element.name
        }
      })
      return name
    },
    // 新增
    handleCreate() {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, {}) // copy obj
      if (this.listQuery.shop_no) this.$set(this.formdata, 'shop_no', this.listQuery.shop_no)
      else if (this.shopList.length > 0) this.$set(this.formdata, 'shop_no', this.shopList[0].shop_no)
      if (this.typeList.length > 0) this.$set(this.formdata, 'type', this.typeList[0].value)
    },
    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        SaveTemplate(this.formdata).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '修改成功'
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
      })
    },
    // 审核
    handleCheck(row, i) {
      var item = Object.assign({}, row)
      item.audit_status = i
      var type = i == '2' ? '审核' : '驳回'
      this.$confirm('确认' + type + '？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          AuditTemplate(item).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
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
            message: '已取消'
          })
        })
    },
    // 启用
    handleON(item, i) {
      ActiveTemplate(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleLine(item) {
      this.formdata = Object.assign({}, item)
      this.dialogFormVisible2 = true
    },
    changeFile(i) {
      this.file_url = i
    },
    submitSure() {
      this.isClick = true
      this.formdata.file_url = this.file_url
      SendMessage(this.formdata).then(response => {
        this.isClick = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.dialogFormVisible2 = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    showDemo() {
      this.demomodel = true
    }
  }
}
// {"search":[{"type":"select","placeholder":"请选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"}],"add":{"show":true,"link":""},"table":[{"prop":"shop_name","type":"text","label":"店铺名","content":"shop_name"},{"prop":"template","content":"template","type":"text","label":"模板"},{"label":"审核状态","prop":"audit_status","content":"audit_status","type":"tag","enum":[{"type":"primary","status_code":"1","status":"未审核"},{"type":"success ","status_code":"2","status":"已审核"},{"type":"warning ","status_code":"3","status":"已拒绝"}]},{"prop":"active_flag","content":"active_flag","label":"启用状态","type":"tag","enum":[{"type":"success ","status_code":"1","status":"启用"},{"type":"primary","status_code":"2","status":"不采用"}]}],"name":"templateList","file":"warehouse","pagesize":"50","port":"GetTemplateList"}
</script>

