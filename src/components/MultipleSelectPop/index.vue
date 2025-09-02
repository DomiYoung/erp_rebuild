<!-- 通用选择弹窗组件 -->
<template>
  <div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      :title="dialogTitle"
      top="5vh"
      width="66%"
    >
      <div>
        <div class="mg_bom_10 chooseMain ">
          <!-- 动态渲染搜索条件 -->
          <template v-for="(field, index) in searchFields">
            <!-- 文本输入框 -->
            <el-input
              v-if="field.type === 'input'"
              :key="index"
              v-model="listQuery[field.prop]"
              :placeholder="field.label"
              :disabled="field.disabled"
              clearable
              filterable
              class="filter-item wth_150 mr_10 "
              @keyup.enter.native="handleFilter"
            />

            <!-- 下拉选择框 -->
            <el-select
              v-else-if="field.type === 'select'"
              :key="index"
              v-model="listQuery[field.prop]"
              :placeholder="field.label"
              :remote-method="field.remote ? (query) => remoteMethodHandle(query, field.remoteMethod, field.remoteList) : null"
              :clearable="field.clearable !== false"
              :filterable="field.filterable !== false"
              :remote="field.remote"
              class="filter-item mr_10 "
              style="width: 150px"
            >
              <el-option
                v-for="item in field.remote ? dynamicLists[field.remoteList] : baseInfo[field.codeType]"
                :key="item.strValue || item.value"
                :label="item.strKey || item.name"
                :value="item.strValue || item.value"
              />
            </el-select>

            <!-- 日期选择器 -->
            <el-date-picker
              v-else-if="field.type === 'date'"
              :key="index"
              v-model="listQuery[field.prop]"
              :type="field.dateType || 'date'"
              :placeholder="field.label"
              :value-format="field.valueFormat || 'yyyy-MM-dd'"
              class="filter-item mr_10 "
              style="width: 150px"
            />
          </template>

          <!-- 搜索按钮 -->
          <el-button
            icon="el-icon-search"
            class="filter-item"
            type="primary"
            @click="handleFilter"
          />
        </div>

        <!-- 表格组件 -->
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :list-query="listQuery"
          :height="tableHeight || 500"
          :selection="true"
          :field-conf="fieldConf"
          @refresh="getList"
          @getSelectionData="getSelectionData"
          @handleSelectionChangeAll="handleSelectionChangeAll"
        />
      </div>

      <!-- 底部按钮 -->
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible = false">取 消</el-button>
          <el-button
            :disabled="multipleSelection.length === 0"
            type="primary"
            @click="handleAdd"
          >确 定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { EexcuteDataSource } from '@/api/system'
import { debounce } from 'lodash'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'

export default {
  name: 'CommonSelectDialog',
  components: {
    CommonTable
  },
  props: {
    // 弹窗标题
    dialogTitle: {
      type: String,
      default: '选择数据'
    },
    // 表格高度
    tableHeight: {
      type: Number,
      default: 500
    },
    // 搜索字段配置
    searchFields: {
      type: Array,
      default: () => []
    },
    // 接口配置
    apiConfig: {
      type: Object,
      default: () => ({
        module: 'erp',
        docModel: '',
        queryName: '',
        fieldConfMethod: ''
      })
    },
    // 基础数据源类型
    baseDataTypes: {
      type: String,
      default: ''
    },
    // 初始查询条件
    initialQuery: {
      type: Object,
      default: () => ({})
    },
    // 固定查询条件（不会被清空）
    fixedQuery: {
      type: Object,
      default: () => ({})
    },
    // 用于处理表头公用字段，但是第一列属于内链连接跳转，需要特殊处理
    specialTreatment: {
      type: Boolean,
      default: false // 是否需要特殊处理
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      list: [],
      dialogTableVisible: false,
      baseInfo: {},
      multipleSelection: [],
      // 动态列表数据
      dynamicLists: {},
      fieldConf: {}
    }
  },
  computed: {
    // 接口字段配置方法
    fieldConfMethod() {
      return this.apiConfig.fieldConfMethod || ''
    }
  },
  created() {
    // 初始化动态列表
    this.initDynamicLists()

    // 获取基础数据
    if (this.baseDataTypes) {
      this.getBaseInfo()
    }
  },
  methods: {
    /**
     * @description: 初始化动态列表
     */
    initDynamicLists() {
      // 遍历搜索字段，为远程搜索的字段创建空数组
      this.searchFields.forEach(field => {
        if (field.remote && field.remoteList) {
          this.$set(this.dynamicLists, field.remoteList, [])
        }
      })
    },

    /**
     * @description: 获取基础数据源
     */
    getBaseInfo() {
      GetBaseData({
        codetypes: this.baseDataTypes
      }).then(response => {
        if (response.data.res_status_code === '0') {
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
     * @description: 打开弹框
     */
    handleOpen() {
      this.$nextTick(() => {
        // 重置查询条件
        this.resetQuery()

        // 显示弹窗
        this.dialogTableVisible = true

        // 获取数据
        this.getList()
      })
    },

    /**
     * @description: 重置查询条件
     */
    resetQuery() {
      // 保留分页信息
      const pageInfo = {
        page_size: this.listQuery.page_size,
        page_no: 1
      }

      // 清空查询条件
      this.listQuery = {
        ...pageInfo,
        ...this.fixedQuery, // 添加固定查询条件
        ...this.initialQuery // 添加初始查询条件
      }

      // 清空选择
      this.multipleSelection = []
    },

    /**
     * @description: 搜索
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 获取列表数据
     */
    getList(data = {}) {
      this.listLoading = true
      let listQuery = {}

      if (data.tableListQuery) {
        // 合并表格组件返回的分页参数
        listQuery = Object.assign(this.listQuery, data.tableListQuery)
      } else {
        listQuery = Object.assign({}, this.listQuery)
      }

      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: this.apiConfig.docModel,
        queryName: this.apiConfig.queryName,
        ...PageInfo,
        query: listQuery
      }

      const paramsObj = {
        module: this.apiConfig.module || 'erp',
        params
      }

      Apis.GetDocumentPageList(paramsObj)
        .then(res => {
          if (res.data.res_status_code === '0') {
            const { data_list, total_count, field_conf } = res.data.res_content
            this.list = data_list
            this.total = total_count
            this.fieldConf = field_conf
            // 特殊处理第一列
            if (this.specialTreatment && this.fieldConf.field_list && this.fieldConf.field_list.length > 0) {
              const firstField = this.fieldConf.field_list[0]
              if (firstField.field_type === 'innerLink') {
                firstField.field_type = 'string' // 将第一列的链接类型改为文本
                firstField.memo = '' // 标记为链接
              }
            }
          } else {
            this.$message.error(res.data.res_message)
          }
        })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 确认选择
     */
    handleAdd() {
      // 处理选中数据
      const selectedData = JSON.parse(JSON.stringify(this.multipleSelection))
      // selectedData.forEach(item => {
      //   item.id = 0
      // })

      // 向父组件发送选中数据
      this.$emit('select', selectedData)

      // 关闭弹窗
      this.dialogTableVisible = false
    },

    /**
     * @description: 多选操作
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 全选操作
     */
    handleSelectionChangeAll(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 远程搜索处理
     */
    remoteMethodHandle(query, codeName, listName) {
      if (query) {
        this.fetchRemoteData(query, codeName, listName)
      } else {
        this.dynamicLists[listName] = []
      }
    },

    /**
     * @description: 远程搜索数据获取
     */
    fetchRemoteData: debounce(async function(query, codeName, listName) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })

        if (+res.data.res_status_code === 0) {
          this.dynamicLists[listName] = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500)
  }
}
</script>

<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
