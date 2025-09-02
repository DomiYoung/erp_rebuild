<!-- 商品需求列表 -->
<template>
  <div>
    <div class="filter-container">
      <el-form :model="listQuery" class="ruleForm">
        <el-select v-trim v-model="listQuery.brand_code" clearable filterable remote placeholder="请选择品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in brand_list" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
        </el-select>
        <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-form-item label="需求时间" prop="time" label-width="80px" style="display: inline-block;vertical-align: top;">
          <el-date-picker
            v-trim
            v-model="listQuery.time"
            type="daterange"
            unlink-panels
            value-format="yyyy-MM-dd"
            style="width: 380px;"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"/>
        </el-form-item>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreateDemand">提需求</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleImport">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
        </el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      </el-form>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="商品编码" prop="goods_no" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" prop="brand_name" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" prop="goods_name" align="left" width="350">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="需求量(个)" prop="require_num" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.require_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="需求时间" prop="require_start_time" align="left" width="240">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.require_start_time, '{y}-{m}-{d}') }}</span> ~
          <span>{{ parseTime(scope.row.require_end_time, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="需求说明" prop="require_remark" align="left" width="420">
        <template slot-scope="scope">
          <span>{{ scope.row.require_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="需求状态" prop="require_status" align="center" width="130">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.require_status == 0">编辑中</el-tag>
          <el-tag v-if="scope.row.require_status == 1">待确认</el-tag>
          <el-tag v-if="scope.row.require_status == 2" type="success">已确认</el-tag>
          <el-tag v-if="scope.row.require_status == 3" type="danger">已驳回</el-tag>
          <el-popover v-if="scope.row.require_status == 3" placement="right" width="600" trigger="click">
            <div style="max-height:600px;overflow-y:auto">
              <span>{{ scope.row.audit_remark }}</span>
              <div v-if="scope.row.audit_remark.length == 0">
                <span style="min-height:300px;text-algin:center;">暂无数据</span>
              </div>
            </div>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" ></i>详情</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="创建人/时间" prop="create_user_name" align="left" width="120">
        <template slot-scope="scope">
          <div>{{ scope.row.create_user_name }}</div>
          <div>{{ parseTime(scope.row.create_time, '{y}-{m}-{d}') }}</div>
        </template>
      </el-table-column>
      <el-table-column label="更新人/时间" prop="update_user_name" align="left" width="120">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user_name }}</div>
          <div>{{ parseTime(scope.row.update_time, '{y}-{m}-{d}') }}</div>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.require_status != 2" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.require_status == 0 || activeTableRow.require_status == 3" size="mini" icon="el-icon-sort" @click.native="handleSubmitDemand(activeTableRow)">
          <span>提交需求</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.approval_flag=1 && activeTableRow.require_status == 1" size="mini" icon="el-icon-folder-checked" @click.native="handleConfirmDemand(activeTableRow)">
          <span>确认需求</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.approval_flag=1 && activeTableRow.require_status == 1" size="mini" icon="el-icon-circle-close" @click.native="handleRejectDemand(activeTableRow)">
          <span>驳回需求</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.require_status != 2" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 编辑需求 -->
    <el-dialog :title="titleType == 'edit' ? '修改商品需求' : '新增商品需求'" :visible.sync="dialogVisible" :append-to-body="true" width="700px">
      <el-form v-loading="dialogLoading" ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right" label-width="80px">
        <el-form-item label="商品名称" prop="goods_no">
          <el-select
            v-trim
            v-model="ruleForm.goods_no"
            :remote-method="remoteGoodsMethod"
            :loading="selectGoodsLoading"
            clearable
            filterable
            remote
            placeholder="请选择商品"
            style="width: 100%;"
            class="filter-item"
            @change="handleGoodsChange">
            <el-option v-for="item in goods_list" :key="item.goods_no" :label="item.goods_name" :value="item.goods_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="商品编码" prop="_goods_no" >
          <el-input
            v-trim
            v-model="ruleForm._goods_no"
            placeholder="请输入商品编码"
            disabled/>
        </el-form-item>
        <el-form-item label="需求量(个)" prop="require_num">
          <el-input
            v-trim
            v-model="ruleForm.require_num"
            placeholder="请输入需求量"/>
        </el-form-item>
        <el-form-item label="需求时间" prop="time">
          <el-date-picker
            v-trim
            v-model="ruleForm.time"
            :picker-options="expireTimeOption"
            type="daterange"
            unlink-panels
            value-format="yyyy-MM-dd"
            style="width: 100%;"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"/>
        </el-form-item>
        <el-form-item label="需求说明" prop="require_remark">
          <el-input
            v-trim
            :rows="4"
            v-model="ruleForm.require_remark"
            type="textarea"
            placeholder="请输入需求说明"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
        <el-button v-if="titleType!=='edit'" type="primary" @click="handleSubmit">提需求</el-button>
      </span>
    </el-dialog>
    <!-- 驳回需求dialog -->
    <el-dialog :visible.sync="dialogRejectVisible" :append-to-body="true" title="驳回需求" width="700px">
      <el-form ref="rejectForm" :model="rejectForm" :rules="rejectRules" class="ruleForm" label-position="right" label-width="80px">
        <el-form-item label="驳回原因" prop="audit_remark">
          <el-input
            v-trim
            :rows="4"
            v-model="rejectForm.audit_remark"
            placeholder="请输入驳回原因"
            type="textarea"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogRejectVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleReject">驳回</el-button>
      </span>
    </el-dialog>
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="导入需求">
      <el-form ref="send" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetCommodityDemandPageList, GetProductListByGoodsName, ImportCommodityDemand, EditCommodityDemand, DeleteCommodityDemandById, UpdateCommodityDemandRequireStatus, ExportCommodityDemand } from '@/api/order'
import { GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'ShopDemandList',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    tableHeight: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      dialogLoading: true, // 新增/编辑分销商loading
      titleType: 'create',
      dialogVisible: false,
      selectGoodsLoading: false,
      exampleFile: process.env.BASE_Download_API + 'Templates/commodity_demand_info_import.xlsx',
      dialogUploadVisible: false,
      dialogRejectVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      brand_list: [], // 品牌下拉
      goods_list: [], // 商品下拉
      ruleForm: {},
      rules: {
        goods_no: [
          { required: true, message: '请填写商品名称', trigger: 'change' }
        ],
        require_num: [
          { required: true, message: '请填写需求量', trigger: 'blur' }
        ],
        time: [
          { required: true, message: '请填写需求时间', trigger: 'blur' }
        ],
        require_remark: [
          { required: true, message: '请填写需求说明', trigger: 'blur' }
        ]
      },
      formdata: {},
      formRules: {},
      rejectForm: {}, // 驳回form
      rejectRules: {
        audit_remark: [
          { required: true, message: '请填写驳回原因', trigger: 'blur' }
        ]
      }, // 驳回rules
      expireTimeOption: {
        disabledDate(date) {
          return date.getTime() < Date.now() - 8.64e7
        }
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
    parseTime,
    amountFormat,
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.listQuery.time) {
        this.listQuery.start_time = this.listQuery.time[0]
        this.listQuery.end_time = this.listQuery.time[1]
      }
      GetCommodityDemandPageList(this.listQuery).then(response => {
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
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_list = response.data.res_content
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 商品下拉远程模糊
    remoteGoodsMethod(query) {
      if (query !== '') {
        this.selectGoodsLoading = true
        GetProductListByGoodsName({ goods_name: query }).then(response => {
          if (response.data.res_status_code == 0) {
            this.selectGoodsLoading = false
            this.goods_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.goods_list = []
      }
    },
    // 商品下拉change
    handleGoodsChange(val) {
      this.$set(this.ruleForm, '_goods_no', val)
    },
    // 导出
    handleDownload() {
      ExportCommodityDemand({ ...this.listQuery }).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 新增需求
    handleCreateDemand() {
      this.titleType = 'create'
      this.dialogVisible = true
      this.dialogLoading = false
      this.ruleForm = Object.assign({}, {}) // copy obj
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },
    // 修改需求
    handleEdit(row) {
      this.titleType = 'edit'
      this.dialogVisible = true
      this.dialogLoading = true
      this.$nextTick(async() => {
        this.ruleForm = row
        await this.remoteGoodsMethod(row.goods_name)
        const time = [row.require_start_time, row.require_end_time]
        this.$set(this.ruleForm, 'time', time)
        this.$set(this.ruleForm, '_goods_no', row.goods_no)
        this.dialogLoading = false
      })
    },
    // 保存需求
    handleSave() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.ruleForm.require_start_time = this.ruleForm.time[0]
          this.ruleForm.require_end_time = this.ruleForm.time[1]
          this.ruleForm.require_status = 0
          EditCommodityDemand(this.ruleForm).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogVisible = false
              this.getList()
            } else {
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
    // 提交需求
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.ruleForm.require_start_time = this.ruleForm.time[0]
          this.ruleForm.require_end_time = this.ruleForm.time[1]
          this.ruleForm.require_status = 1
          EditCommodityDemand(this.ruleForm).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogVisible = false
              this.getList()
            } else {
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
    // 导入button
    handleImport() {
      this.dialogUploadVisible = true
      this.$set(this.formdata, 'file_path', '')
    },
    changeFile(i) {
      this.formdata.file_path = i
    },
    // 提交导入
    submitFile() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          ImportCommodityDemand(this.formdata).then(response => {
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
          })
        } else {
          return false
        }
      })
    },
    // 右键提交需求
    handleSubmitDemand(row) {
      this.$confirm('是否提交需求?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        UpdateCommodityDemandRequireStatus({
          id: row.id,
          require_status: 1
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功！'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
        .catch((err) => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 确认需求
    handleConfirmDemand(row) {
      this.$confirm('是否确认需求?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        UpdateCommodityDemandRequireStatus({
          id: row.id,
          require_status: 2
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功！'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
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
    // 驳回需求
    handleRejectDemand() {
      this.dialogRejectVisible = true
      this.rejectForm = Object.assign({}, {})
    },
    // 提交驳回
    handleReject() {
      this.$refs['rejectForm'].validate(valid => {
        if (valid) {
          UpdateCommodityDemandRequireStatus({
            ...this.rejectForm,
            id: this.activeTableRow.id,
            require_status: 3
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogRejectVisible = false
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.getList()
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
    // 列表删除
    handleDelete(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteCommodityDemandById({
            id: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    }
  }
}
</script>

<style lang="scss" scoped>
a {
  text-decoration: underline;
}
</style>
