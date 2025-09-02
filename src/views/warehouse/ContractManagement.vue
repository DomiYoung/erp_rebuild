<template>
  <div class="app-container">
    <!-- 合同管理 -->
    <div class="filter-container">
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      border
      fit
      :height="height"
      stripe 
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="合同状态" sortable="custom" prop="valid_flag" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.valid_flag == 1 ? '有效':'无效' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同名称" sortable="custom" prop="template_type" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.template_type == '0'">一般贸易</span>
          <span v-if="scope.row.template_type == '1'">跨境境内交易贸易</span>
          <span v-if="scope.row.template_type == '2'">跨境境外交易贸易</span>
        </template>
      </el-table-column>
      <el-table-column label="最近一次操作时间" sortable="custom" prop="update_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作人" sortable="custom" prop="update_user_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleViewBtn(activeTableRow)">
          <span>预览</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.valid_flag == 1" size="mini" icon="el-icon-edit-outline" @click.native="handleDeleteBtn(activeTableRow)">
          <span>设置无效</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.valid_flag == 0" size="mini" icon="el-icon-edit-outline" @click.native="handleDeleteBtn(activeTableRow)">
          <span>设置有效</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="title" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="130px">
        <el-form-item label="合同名称" prop="template_type">
          <el-select v-trim v-model="formdata.template_type" :disabled="titleName == 1" filterable placeholder="请选择合同名称">
            <el-option v-for="item in contractList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="上传公章" prop="official_seal_url">
          <UploadFile
            :files="formdata.official_seal_url"
            :accepted-files="'.jpg,.gif,.png,.pdf'"
            :max-files="100"
            :disabled="true"
            :filenames="formdata.official_seal_name"
            @changeFile="changeFile"
            @changeFileName="changeFileName"
          />
        </el-form-item>
        <el-form-item label="上传合同" prop="original_file_url">
          <UploadFile
            :files="formdata.original_file_url"
            :accepted-files="'.doc,.docx'"
            :max-files="1"
            :disabled="true"
            @changeFile="changeFile1"
            @changeFileName="changeFileName1"
          />
        </el-form-item>
        <div class="warning">
          <p class="tit">温馨提示：</p>
          <p class="con">
            1.请将合同内容以WORD形式提交，合同上传后，点击合同进行预览，并进行确认。
          </p>
          <p>
            2.请勿多次修改合同条款，因每提交一次，代发用户就需重新签约一次！
          </p>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :disabled="disView" type="primary" @click="handlePreview">预览</el-button>
      </div>
    </el-dialog>
    <!-- 适合doc的文档浏览 -->
    <!-- 预览 -->
    <el-dialog :visible.sync="dialogFormVisibleView" :append-to-body="true" title="预览" width="60%">
      <iframe :src="viewUrl" width="100%" height="600" frameborder="1"></iframe>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleView = false">取消</el-button>
        <el-button type="primary" @click="handleSure">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetContractTemplateList, // 合同列表
  CreateExampleContract, // 合同预览
  SaveContractTemplate, // 新增编辑合同
  UpdateTemplateStatus // 设置合同模板无效
} from '@/api/warehouse'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'ContractManagement',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      list: [],
      contractList: [
        {
          value: '0',
          name: '一般贸易'
        },
        {
          value: '1',
          name: '跨境境内交易贸易'
        },
        {
          value: '2',
          name: '跨境境外交易贸易'
        }
      ],
      title: '',
      titleName: null, // 编辑新增
      dialogFormVisible: false, // 模态框
      dialogFormVisibleView: false, // 预览模态框
      formdata: {
        id: null,
        template_type: '',
        official_seal_url: '', // 公章
        official_seal_name: '', // 公章名称
        original_file_url: '' // 合同
      },
      rules: {
        template_type: [{ required: true, message: '请选择合同名称', trigger: 'change' }],
        official_seal_url: [{ required: true, message: '请上传公章', trigger: ['blur', 'change'] }], // 公章
        original_file_url: [{ required: true, message: '请上传合同', trigger: ['blur', 'change'] }]
      },
      viewUrl: '', // 预览得地址
      disView: false // 预览按钮
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    parseTime,
    amountFormat,
    getList() {
      this.listLoading = true
      GetContractTemplateList().then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content
          this.total = response.data.res_content.length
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
    // 排序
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
    // 上传公章
    changeFile(i) {
      this.$set(this.formdata, 'official_seal_url', i)
    },
    changeFileName(i) {
      this.$set(this.formdata, 'official_seal_name', i)
    },
    // 上传合同
    changeFile1(i) {
      this.$set(this.formdata, 'original_file_url', i)
    },
    changeFileName1(i) {
      console.log(i)
    },
    // 新增按钮
    handleAddBtn() {
      this.titleName = 0
      this.title = '新增'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.formdata.id = null
        console.log(this.formdata)
      })
    },
    // 修改按钮
    handleEditBtn(row) {
      this.titleName = 1
      this.title = '修改'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        const rowData = Object.assign({}, row)
        this.formdata.id = rowData.id
        this.formdata.template_type = rowData.template_type
        this.formdata.original_file_url = rowData.original_file_url
        this.formdata.official_seal_url = rowData.official_seal_url
        this.formdata.official_seal_name = rowData.official_seal_name // 公章名称
      })
    },
    // 预览按钮
    handleViewBtn(row) {
      const contract_url = row.formal_contract_url
      window.open(this.BASE_CDN_API + contract_url)
    },
    // 设置无效/有效
    handleDeleteBtn(row) {
      const rowData = Object.assign({}, row)
      if (rowData.valid_flag == 0) {
        rowData.valid_flag = 1
      } else {
        rowData.valid_flag = 0
      }
      UpdateTemplateStatus(rowData).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '设置成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 预览
    handlePreview() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          this.disView = true
          CreateExampleContract(this.formdata).then(res => {
            this.disView = false
            if (res.data.res_status_code == 0) {
              this.viewUrl = res.data.res_content
              this.dialogFormVisibleView = true
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 确认
    handleSure() {
      if (this.titleName == 0) {
        this.formdata.id = null
      }
      SaveContractTemplate(this.formdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.dialogFormVisible = false
          this.dialogFormVisibleView = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style scoped>
.warning{
    background-color:#fdf6ec;
    color:#e6a23c;
    padding:8px 16px;
    box-sizing:border-box;
    border-radius:4px;
}
.warning .tit{
    font-weight:700;
    font-size:14px;
}
.warning .con{
    line-height: 4px;
}
</style>
