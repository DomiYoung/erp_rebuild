<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" >
        <div slot="searchHeader">
          <el-select v-model="listQuery.level_1_id" clearable filterable placeholder="一级分类" style="width: 180px;" class="filter-item" @change="getChildClassify(listQuery.level_1_id,1,'second_level_classify')">
            <el-option v-for="item in first_level_classify" :key="item.id" :label="item.property_value" :value="item.id"/>
          </el-select>
          <el-select v-model="listQuery.level_2_id" clearable filterable placeholder="二级分类" style="width: 180px;" class="filter-item" @change="getChildClassify(listQuery.level_2_id,2,'third_level_classify')" >
            <el-option v-for="item in second_level_classify" :key="item.id" :label="item.property_value" :value="item.id"/>
          </el-select>
          <el-select v-model="listQuery.level_3_id" clearable filterable placeholder="三级分类" style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in third_level_classify" :key="item.id" :label="item.property_value" :value="item.id"/>
          </el-select>
          <el-select v-model="listQuery.status" clearable filterable placeholder="状态" style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.BasicDataStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button v-waves class="filter-item primary-btn hasIcon-btn" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          </div>
          <div>
            <el-button v-waves class="filter-item primary-btn hasIcon-btn" icon="el-icon-plus" round type="primary" @click="handleAddParent">新增一级分类</el-button>
            <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" round type="default" @click="handleDownload" >导出</el-button>
          </div>
        </div>
      </AdvancedSearch>
      <!-- 表格 -->
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :height="tableHeight"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        :data="list"
        row-key="id"
        border
        fit
        highlight-current-row
        style="width: 100%;margin-top:10px"
        header-cell-class-name="headerstyle2"
        @row-contextmenu="openMenu"
        @row-click="openMenu"
      >
        <!-- 根据表头数据headerData，循环展示对应列数据 -->
        <template v-for="(item, index) in headerData">
          <el-table-column
            v-if="item.is_show > 0"
            :fixed="item.freeze_type == '' ? false : item.freeze_type"
            :label="item.field_name"
            :key="index"
            :sortable="item.is_sort > 0"
            :show-overflow-tooltip="item.show_tooltip > 0"
            :prop="item.field_code"
            :align="item.text_align"
            :width="item.is_fixed_colwidth ? item.field_width:''"
            :min-width="item.field_width ? item.field_width : ''"
          >
            <template slot-scope="scope">
              <template v-if="item.field_code === 'status'">
                <tag :scene="changeType(scope.row,baseInfo.BasicDataStatus,'status',['name','style_label'])[1] ">{{ changeType(scope.row,baseInfo.BasicDataStatus,'status',['name','style_label'])[0] }}</tag>
              </template>
              <template v-else-if="item.field_code === 'business_property_ids'">
                <el-popover :width="filterBoolObj(scope.row.business_property_ids).length>1?'220':'135'" placement="left" trigger="hover">
                <el-row :gutter="8">
                  <el-col
                    v-for="(temp,index) in filterBoolObj(scope.row.business_property_ids)"
                    :key="index"
                    :span="scope.row.business_property_ids&&filterBoolObj(scope.row.business_property_ids).length>4?12:24">
                    {{ temp }}
                  </el-col>
                </el-row>
                <span
                  v-show="filterBoolObj(scope.row.business_property_ids)&&filterBoolObj(scope.row.business_property_ids).length>1"
                  slot="reference"
                  :class="['primarycolor', 'cp']">
                  ({{ filterBoolObj(scope.row.business_property_ids).length }}){{ filterBoolObj(scope.row.business_property_ids)[0] }}</span>
              </el-popover>
              <span
                v-show="scope.row.business_property_ids&&filterBoolObj(scope.row.business_property_ids).length==1"
                class="primarycolor cp">{{ filterBoolObj(scope.row.business_property_ids)[0] }}</span>
              </template>
              <template v-else-if="['update_time','create_time'].includes(item.field_code)">
                <span>{{ parseTime(scope.row[item.field_code]) }}</span>
              </template>
              <template v-else>
                {{ scope.row[item.field_code] }}
              </template> 
            </template>
          </el-table-column>
        </template>
      </el-table>
      <Contextmenu ref="menu" :offset-y="80">
        <div slot="menuList">
          <!-- 父级分类没有停用，允许有下级分类 -->
          <el-dropdown-item v-if="+activeTableRow.status === 40 && +activeTableRow.is_need_child === 1" size="mini" icon="el-icon-plus" @click.native="handleAddChild(activeTableRow)">
            <span>新增下级分类</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="+activeTableRow.status === 40" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)" >
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="+activeTableRow.status === 40" size="mini" icon="el-icon-remove-outline" @click.native="handleStop(activeTableRow)">
            <span>停用</span>
          </el-dropdown-item>
         <!-- 父级禁用的状态下，不能直接启用子级，需要先启用父级，再手动启用子级 -->
         <el-dropdown-item v-if="(+activeTableRow.status === 10 && +activeTableRow.parent_status === 40) || (+activeTableRow.status === 10 && +activeTableRow.level === 0) " size="mini" icon="el-icon-refresh" @click.native="handleRestore(activeTableRow)" >
            <span>启用</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>

      <el-dialog :title="title" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="500px">
        <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="150px" class="demo-ruleForm">
          <el-row>
            <el-col :span="22">
              <el-form-item label="采购分类" prop="property_value">
                <el-input v-trim v-model="formdata.property_value" placeholder="分类"/>
              </el-form-item>
            </el-col>
            <el-col :span="22">
              <el-form-item label="是否需要下级分类" prop="is_need_child">
                <el-select v-trim v-model="formdata.is_need_child" :disabled="isDisabled" placeholder="是否需要下级分类" class="w100" >
                  <el-option v-for="item in baseInfo.common_bool" :key="+item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit">保存</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import {
  AddPurchaseCategory,//新增分类
  EditPurchaseCategory,
  GetPurchaseCategoryListByCondition,
  GetPurchaseSecond,
  RecoverPurchaseCategory,
  DisabledPurchaseCategory
} from '@/api/product'
import resizableTableMixin from '@/utils/resizableTableMixin'
import Contextmenu from '@/components/Contextmenu'
import { changeType,parseTime } from '@/utils/index'
import { GetBaseDataInt } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { GetUserListField } from '@/api/erpCommon'
export default {
  name: 'BusinessClassification',
  components: {
    // 组件的引用
    AdvancedSearch,
    Contextmenu
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      tableKey: 0,
      listQuery: {},
      list: [],
      exportFlag: false,
      loading: false,
      listLoading: false,
      first_level_classify: [], // 一级分类
      second_level_classify: [], // 二级分类
      third_level_classify: [], // 三级分类
      dialogVisible: false,
      formdata: {},
      title: '',
      activeTableRow: {},
      baseInfo: {},
      type: 'create',
      classFinanceChildList: [],
      rules: {
        property_value: [
          { required: true, message: '请填写财务分类', trigger: 'blur' }
        ]
      },
      headerData: []
    }
  },
  computed: {
    isDisabled() {
      /**
       *  次分类有子分类    =>  是否需要下级分类按钮禁用
       *  是否需要下级分类 (否)  且 此分类关联商品   =>  是否需要下级分类按钮禁用
       */
      return ('children' in this.formdata && this.formdata.children.length > 0) || (+this.formdata.is_need_child === 0 && this.formdata.related_goods_num > 0)
    }
  },
  watch: {
    // 监测变化
  },
  created() {
    this.getFieldList()
    this.getInfo()
    this.getFirstLevelClassify()
  },

  mounted() {
    // 页面进入时加载内容时干些事情

  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
  },
  methods: {
    // 方法
    changeType,
    parseTime,

    filterBoolObj(obj) {
      // 字符串用逗号分隔
      return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
    },

    /**
 * @description: 获取表头信息
 * @return {*}
 */
    getFieldList() {
      GetUserListField({
        function_method: 'GetPurchaseList'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const list = response.data.res_content.field_list
          this.$set(this, 'headerData', list)
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getInfo() {
      GetBaseDataInt({ codetypes: 'BasicDataStatus,common_bool' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取一级分类
     * @return {*}
     */
    getFirstLevelClassify() {
      GetPurchaseSecond().then(response => {
        if (response.data.res_status_code === '0') {
          this.first_level_classify = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 触发二级分类，获取三级分类信息
     * @return {*}
     */
    handleReset(parent_id, level) {
      if (!parent_id) {
        switch (level) {
          case 1:
            this.second_level_classify = []
            this.third_level_classify = []
            this.listQuery.level_2_id = ''
            this.listQuery.level_3_id = ''
            break
          case 2:
            this.third_level_classify = []
            this.listQuery.level_3_id = ''
            break
        }
      }
    },

    handleResponse(response, classify) {
      if (response.data.res_status_code === '0') {
        this[classify] = response.data.res_content
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },

    getChildClassify(parent_id, level, classify) {
      this.handleReset(parent_id, level)
      if (parent_id) {
        const params = { parent_id, level }
        GetPurchaseSecond(params).then(response => this.handleResponse(response, classify))
      }
    },

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.getList()
    },

    getList() {
      this.listLoading = true
      GetPurchaseCategoryListByCondition(this.listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
      * @description: 新增一级分类
      * @return {*}
      */
    handleAddParent() {
      this.formdata = {...{ parent_id: 0, is_need_child: 1,level:0 }} // 默认首级  需要下级分类
      this.dialogVisible = true
      this.type = 'create'
      this.title = `新增一级分类`
      this.clearValidate()
    },

    /**
      * @description: 右键打开菜单
      * @param {*} row
      * @param {*} column
      * @param {*} event
      * @return {*}
      */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
      * @description: 新增下级分类
      * @return {*}
      */
    handleAddChild() {
      this.formdata = {
        parent_id: this.activeTableRow.id,
        is_need_child: 1,
        level: this.activeTableRow.level + 1 // 当前级别 + 1
      }
      this.dialogVisible = true
      this.type = 'create'
      this.title = `新增下级分类`
      this.clearValidate()
    },

    /**
     * @description: 编辑分类(适配多级)
     * @return {*}
     */
    handleEdit() {
      this.formdata = {...this.activeTableRow}
      this.dialogVisible = true
      this.title = `编辑${this.convertToChinese(this.activeTableRow.level + 1)}级分类`
      this.type = 'edit'
      this.getFinaceChildList() // 编辑的时候获取二级财务分类回显
      this.clearValidate()
    },

    convertToChinese(num) {
      const numToChinese = {
        0: '零',
        1: '一',
        2: '二',
        3: '三',
        4: '四',
        5: '五',
        6: '六',
        7: '七',
        8: '八',
        9: '九',
        10: '十'
        // 如果你需要更高的数字，就继续扩展这个列表
      }
      return numToChinese[num]
    },

    /**
     * @description: 获取财务二级分类
     * @return {*}
     */
    async getFinaceChildList(action) {
      if (!this.formdata.finance_level_1_property_id) {
        return this.$set(this.formdata, 'finance_property_id', '')
      }
      try {
        const response = await GetFinancialCategory({ parent_id: this.formdata.finance_level_1_property_id })
        if (+response.data.res_status_code === 0) {
          this.classFinanceChildList = response.data.res_content
          action === 'changeSelect' && this.$set(this.formdata, 'finance_property_id', '') // 通过手动选择触发一级分类，默认清空二级财务分类
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: 'There was a problem getting the financial category'
        })
      }
    },

    /**
     * @description:清除表单校验
     * @return {*}
     */
    clearValidate() {
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    /**
     * @description: 停用
     * @return {*}
     */
    handleStop(activeTableRow) {
      const confirmationMessage = activeTableRow.children.length > 0
        ? `确认是否停用该${this.convertToChinese(activeTableRow.level + 1)}级分类!`
        : `确认是否停用该${this.convertToChinese(activeTableRow.level + 1)}级分类!`
      this.$confirm(confirmationMessage, '停用', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        dangerouslyUseHTMLString: true,
        type: 'warning'
      })
        .then(() => {
          DisabledPurchaseCategory({ operate_category_id: activeTableRow.id }).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功!'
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
            message: '已取消'
          })
        })
    },

    /**
     * @description: 启用
     * @return {*}
     */
    handleRestore(activeTableRow) {
      const confirmationMessage = activeTableRow.children.length > 0
        ? `确认是否启用该级分类!<br/>启用后，该下级分类需要人工自行确认启用!`
        : `确认是否启用该级分类!`
      this.$confirm(confirmationMessage, '启用', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        dangerouslyUseHTMLString: true,
        type: 'warning'
      })
        .then(() => {
          RecoverPurchaseCategory({ operate_category_id: activeTableRow.id }).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功!'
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
            message: '已取消'
          })
        })
    },

    /**
     * @description: 删除
     * @return {*}
     */
    handleDelete(activeTableRow) {
      this.$confirm(`确认是否删除该分类！`, '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DelClassificationById(activeTableRow).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功!'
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
            message: '已取消'
          })
        })
    },

    /**
     * @description: 点击保存
     * @return {*}
     */
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = {...this.formdata}
          const apiFunctionMap = {
            'create': AddPurchaseCategory,
            'edit': EditPurchaseCategory
          }
          this.loading = true
          apiFunctionMap[this.type](formdata).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogVisible = false
              this.getList()
              this.type === 'create' && this.getFirstLevelClassify() // 新增完分类需要重新获取下分类接口
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
            .finally(() => {
              this.loading = false
            })
        } else {
          return false
        }
      })
    },

    /**
      * @description: 导出
      * @return {*}
      */
    async handleDownload() {
      const listQuery = JSON.parse(JSON.stringify(this.listQuery))
      listQuery.export = 1
      this.exportFlag = true

      try {
        const response = await GetPurchaseCategoryListByCondition(listQuery)

        if (response.data.res_status_code === '0') {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: 'An error occurred while trying to download the file.'
        })
      } finally {
        this.exportFlag = false
      }
    }

  }
}
</script>
