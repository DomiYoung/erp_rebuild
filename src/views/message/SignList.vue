<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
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
      <el-table-column label="签名" sortable="custom" prop="sign" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.sign }}</span>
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
          <el-tag v-if="scope.row.active_flag=='2'" type="primary">不启用</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          :disabled="activeTableRow.audit_status=='1'?false:true"
          size="mini"
          icon="el-icon-check"
          @click.native="handleCheck(activeTableRow,'2')"
        >
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.audit_status=='1'?false:true"
          size="mini"
          icon="el-icon-close"
          @click.native="handleCheck(activeTableRow,'3')"
        >
          <span>拒绝</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.audit_status=='2'&&activeTableRow.active_flag=='2'?false:true"
          size="mini"
          icon="el-icon-video-play"
          @click.native="handleON(activeTableRow,'1')"
        >
          <span>启用</span>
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
        <el-form-item label="签名" prop="sign">
          <el-input v-trim v-model="formdata.sign" type="text" placeholder="请输入申请备注"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> “签名”即短信发送所关联的店铺名或店铺简称</p>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确认</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetSignList,
  SaveSign,
  AuditSign,
  ActiveSign,
  SendMessage
} from '@/api/message'
import { GetShopByUser } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'SignList',
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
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
      audit_status: [
        { label: '未审核', value: '1' },
        { label: '已审核', value: '2' },
        { label: '已拒绝', value: '3' }
      ],
      dialogFormVisible: false,
      formdata: {}
    }
  },
  computed: {
    rules: function() {
      var checkIdcard = (rule, value, callback) => {
        setTimeout(() => {
          if (value.length > 10) {
            callback(new Error('签名不能超过十个字'))
          } else {
            callback()
          }
        }, 100)
      }
      const rules = {
        shop_no: [
          {
            required: true,
            message: '请选择店铺',
            trigger: 'blur'
          }
        ],
        sign: [
          {
            required: true,
            message: '请输入签名',
            trigger: 'blur'
          },
          { validator: checkIdcard, trigger: 'blur' }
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
      GetSignList(this.listQuery).then(response => {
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
    // 新增
    handleCreate() {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, {}) // copy obj
      if (this.listQuery.shop_no) this.$set(this.formdata, 'shop_no', this.listQuery.shop_no)
      else if (this.shopList.length > 0) this.$set(this.formdata, 'shop_no', this.shopList[0].shop_no)
    },
    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        SaveSign(this.formdata).then(response => {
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
          AuditSign(item).then(response => {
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
      ActiveSign(item).then(response => {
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
    }
  }
}
// {"search":[{"type":"select","placeholder":"请选择店铺","model":"shop_no","dataname":"","func":"GetDfShopList","label":"shop_name","value":"shop_no","format":"","data":"shopList"}],"add":{"show":true,"link":""},"table":[{"prop":"shop_name","type":"text","label":"店铺名","content":"shop_name"},{"prop":"sign","content":"sign","type":"text","label":"签名"},{"label":"审核状态","prop":"audit_status","content":"audit_status","type":"tag","enum":[{"type":"primary","status_code":"1","status":"未审核"},{"type":"success ","status_code":"2","status":"已审核"},{"type":"warning ","status_code":"3","status":"已拒绝"}]},{"prop":"active_flag","content":"active_flag","label":"启用状态","type":"tag","enum":[{"type":"success ","status_code":"1","status":"启用"},{"type":"primary","status_code":"2","status":"不采用"}]}],"name":"signList","file":"warehouse","pagesize":"50","port":"GetSignList"}
</script>

