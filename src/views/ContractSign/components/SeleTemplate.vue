<template>
  <div>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisible" :append-to-body="true" title="选择模板" top="5vh" width="1200px" @close="handleClose">
      <el-input v-trim v-model="listQuery.template_name" placeholder="合同名称" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.esign_template_type" clearable filterable placeholder="模板类型" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in templateTypeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.template_type" clearable filterable placeholder="类别" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.tag" clearable filterable placeholder="标签" style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in tagList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.user_name" placeholder="使用人" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-table
        v-loading="listLoading"
        ref="tableTemplate"
        :data="list"
        :height="300"
        style="margin-top:10px;"
        border
        fit
        stripe
        highlight-current-row
        header-cell-class-name="headerstyle"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="60"/>
        <el-table-column label="合同名称" width="280" prop="name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="类别" width="120" prop="type" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.type }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="offline===0" label="合同文件" width="100" prop="url" align="center">
          <template slot-scope="scope">
            <a v-if="scope.row.url" :href="scope.row.url" target="view_window">
            <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
          </template>
        </el-table-column>
        <el-table-column label="标签" width="100" prop="tag" align="center">
          <template slot-scope="scope">
            <el-tag>{{ scope.row.tag }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="模板类型" sortable="custom" width="100" prop="template_type_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.template_type_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="使用人" sortable="custom" width="120" prop="user_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="描述" min-width="140" prop="remark" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">关闭</el-button>
        <el-button type="primary" @click="handleSave">确定</el-button>

      </span>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetTemplateType, // 类别
  GetTemplateTag, // 标签
  GetTemplateList // 列表接口
} from '@/api/contractSign'
import { GetBaseData } from '@/api/common'
import { GetUserList } from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'SeleTemplate',
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    open: {
      type: Boolean
    },
    offline: {
      type: Number
    },
    source: {
      type: Number,
      default: 0
    },
    // 根据外面的选择判断里面的值再次添加是否重复
    copyTemplateList: {
      type: Array,
      default: []
    }
  },
  data() {
    return {
      dialogVisible: false,
      typeList: [],
      tagList: [],
      list: [], // 选择的
      tableTemplateList: [], // 模板表格list
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      total: 0,
      listLoading: false, // 加载loading
      templateTypeList: Object.freeze([]) // 模板类型
    }
  },
  watch: {
    open(newValue, oldValue) {
      console.log(newValue)
      this.dialogVisible = newValue
      if (this.dialogVisible) {
        this.getInfo()
        this.getList()
      }
    }
  },
  methods: {
    handleFilter() {
      this.getList()
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.offline = this.offline
      listQuery.source = this.source
      GetTemplateList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseData({ codetypes: 'esign_template_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.templateTypeList = response.data.res_content.esign_template_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 类别
      GetTemplateType().then(res => {
        if (res.data.res_status_code == 0) {
          this.typeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 标签
      GetTemplateTag().then(res => {
        if (res.data.res_status_code == 0) {
          this.tagList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 选择列表添加至外面列表
    handleSelectionChange(item) {
      this.tableTemplateList = item
    },
    // 确定按钮添加至外面列表中
    handleSave() {
      // 判断所选的外面是否包含，不可重复添加。
      const ids = this.tableTemplateList.map((item) => {
        return item.id
      })
      let flag = false
      this.copyTemplateList.forEach((item) => {
        if (ids.includes(item.id)) {
          flag = true
        }
      })
      if (flag) {
        return this.$message({
          type: 'error',
          message: '选择的模板存在已经重复选择的项，请重新选择'
        })
      }
      this.$emit('AddTemplateList', this.tableTemplateList)
      this.$emit('closeEmit', false)
    },
    // 关闭模板框
    handleClose() {
      this.$emit('closeEmit', false)
    }

  }
}
</script>
