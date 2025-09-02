<template>
  <div class="padding-10-container app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-select
            v-model="listQuery.material_category"
            style="width: 250px"
            clearable
            class="filter-item"
            multiple
            collapse-tags
            placeholder="物料类型"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.material_category"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-model="listQuery.wdt_spec_no"
            v-trim
            placeholder="物料编码"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.goods_name"
            v-trim
            placeholder="物料名称"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.provider_no"
            style="width: 250px"
            clearable
            multiple
            collapse-tags
            class="filter-item"
            placeholder="协同委外加工商"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in providerList"
              :key="item.provider_no"
              :label="item.provider_name"
              :value="item.provider_no"
            />
          </el-select>
          <el-select
            v-model="listQuery.status"
            class="filter-item"
            style="width: 150px"
            clearable
            multiple
            collapse-tags
            placeholder="状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.BasicDataStatus"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button
              type="primary"
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              @click="handleFilter"
            />
          </div>
          <div>
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              :disabled="!multipleSelection.length"
              :loading="loading"
              @click="handleBomExpand"
            >
              根据BOM展开物料
            </el-button>
            <el-button
              v-waves
              :disabled="!multipleSelection.length"
              class="filter-item"
              :loading="approvalLoading"
              @click="handleBatchApproval()"
            >批量提交审批</el-button>
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              icon="el-icon-plus"
              @click="handleCreate"
            >
              新增
            </el-button>
            <el-button
              v-waves
              :disabled="exportExcelFlag"
              :icon="exportExcelFlag ? 'el-icon-loading' : 'el-icon-download'"
              round
              class="filter-item"
              @click.native="handleExportExcel"
            >
              导出
            </el-button>
            <el-button
              v-waves
              round
              class="filter-item"
              @click.native="handleUpload"
            >
              导入
            </el-button>
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :selection="true"
      :select-init="selectInit"
      :list-loading="listLoading"
      :height="tableHeight"
      @getSelectionData="getSelectionData"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- 导入 -->
    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="MapleMaterialFactoryImport"
      @submitFile="submitFile"
    />
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import { GetManufacureProviders } from '@/api/baseInfo'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch' // 搜索组件
import Contextmenu from '@/components/Contextmenu' // 右键菜单
import Apis from '@/api/commonPage/commonList.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import UploadTemplate from '@/components/UploadTemplate'
import {
  Import, // 导入数据
  BomExpand // 根据BOM展开物料
} from '@/api/systemApi/skuFactoryRelationshipMasterData'
export default {
  name: 'SkuFactoryRelationshipMasterData',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    UploadTemplate
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {},
  data() {
    return {
      exportExcelFlag: false, // 导出excel时间
      importFlag: false, // 导入
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      listLoading: true, // 列表加载loading
      field_conf: {}, // 动态表头
      total: 0,
      list: [],
      baseInfo: {},
      providerList: [],
      activeTableRow: {}, // 当前选中数据（点击到列表的行数据）
      multipleSelection: [],
      uploadFormdata: {},
      loading: false,
      approvalLoading: false
    }
  },
  computed: {},
  watch: {

  },
  activated() {
    // 当组件被激活时触发
    this.$refs.table.doLayout()
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() { },
  methods: {
    checkPermissionByMeta,
    exportBlob,

    // 方法
    selectInit(row, index) {
      return true
    },

    /**
         * @description: 获取初始化信息
         * @param {type}
         * @return {type}
         */
    async getInfo() {
      GetBaseData({ codetypes: 'material_category,BasicDataStatus' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetManufacureProviders().then(response => {
        if (response.data.res_status_code === '0') {
          this.providerList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
      * @description: 查询
      * @param {type}
      * @return {type}
      */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
      * @description: 列表
      * @param {type}
      * @return {type}
      */
    getList() {
      this.listLoading = true
      const listQuery = this.formatQueryParams(Object.assign({}, this.listQuery))
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MapleMaterialFactory',
        queryName: 'GetMapleMaterialFactory',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 格式化查询参数,数组转字符串
     * @param {*} query
     * @return {*}
     */
    formatQueryParams(query) {
      const formattedQuery = {}
      Object.keys(query).forEach(key => {
        const value = query[key]
        // 检查是否为数组
        if (Array.isArray(value)) {
          // 将数组转换为逗号分隔的字符串
          formattedQuery[key] = value.join(',')
        } else {
          // 非数组值直接赋值
          formattedQuery[key] = value
        }
      })
      return formattedQuery
    },

    /**
     * @description: 创建仓库主数据
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: '/system/skuFactoryRelationshipMasterData/detail',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          businessType: 17,
          backPath: '/system/skuFactoryRelationshipMasterData'
        }
      })
    },

    /**
      * @description: 查看仓库主数据详情
      * @param {type}
      * @return {type}
     */
    handleOpenDetail(activeTableRow) {
      this.$router.push({
        path: '/system/skuFactoryRelationshipMasterData/detail',
        query: {
          t: +new Date(),
          backPath: '/system/skuFactoryRelationshipMasterData',
          type: '2',
          businessType: 17,
          id: activeTableRow.id
        }
      })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExportExcel() {
      this.exportExcelFlag = true
      const listQuery = this.formatQueryParams(Object.assign({}, this.listQuery))
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'MapleMaterialFactory',
        queryName: 'GetMapleMaterialFactory',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
        .finally(() => {
          this.exportExcelFlag = false
        })
    },

    /**
     * @description: 勾选数据
     * @param {type}
     * @return {type}
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 根据BOM展开物料
     * @param {type}
     * @return {type}
     */
    async handleBomExpand(activeTableRow) {
      let ids = []
      // 批量发布订单
      const multipleSelection = this.multipleSelection
      const allStatusValid = multipleSelection.every(el => (el.material_category === '001' || el.material_category === '002'))

      if (!allStatusValid) {
        this.$message({
          type: 'warning',
          message: '只有 物料类型：成品 or 半成品，才可点击此按钮，生成生产所需的物料并推送给协同的工厂！！！'
        })
        return // 停止执行函数
      }
      ids = multipleSelection.map(el => el.id)

      try {
        // 显示确认对话框
        await this.$confirm('确定是否根据BOM展开物料！！！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        this.loading = true

        // 调用删除 API
        const res = await BomExpand({ ids })

        // 处理响应
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: res.data.res_content
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.getList()
      } catch (error) {
        // 处理用户取消操作或 API 调用错误
        if (error !== 'cancel') {
          this.$message.error('操作失败')
        }
      } finally {
        this.loading = false
      }
    },

    /**
     * @description: 批量提交审批
     * @param {type}
     * @return {type}
     */
    async handleBatchApproval() {
      let ids = []
      // 批量提交审批
      const multipleSelection = this.multipleSelection
      const allStatusValid = multipleSelection.every(el => el.status === 20)

      if (!allStatusValid) {
        this.$message({
          type: 'warning',
          message: '只有草稿状态才能批量提交审批'
        })
        return // 停止执行函数
      }
      ids = multipleSelection.map(el => el.ChangeApplyId)

      try {
        // 显示确认对话框
        this.approvalLoading = true
        await this.$confirm('确定是否批量提交审批！！！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        let params = {}
        const queryData = {
          DocModel: 'MapleMaterialFactory',
          Ids: ids
        }
        params = {
          module: 'erp',
          params: { ...queryData }
        }

        // 调用删除 API
        const res = await Apis.BatchCreateJJFlow(params)

        // 处理响应
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.getList()
      } catch (error) {
        // 处理用户取消操作或 API 调用错误
        if (error !== 'cancel') {
          this.$message.error('操作失败')
        }
      } finally {
        this.approvalLoading = false
      }
    },

    /**
      * @description: 导入
      * @return {*}
      */
    handleUpload() {
      this.uploadFormdata.filePath = ''
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 导入确定按钮
     * @param {*} path
     * @return {*}
     */
    submitFile(file_path) {
      this.uploadFormdata.filePath = file_path
      Import(this.uploadFormdata).then(res => {
        const { res_content, res_message, res_status_code } = res.data
        if (res_status_code === '0') {
          this.$refs.uploadTemplate.handleClose()
          this.getList()
          this.$emit('finsh')
        } else if (res_status_code === '99999') {
          this.$refs.uploadTemplate.submitErrorCb(res_content)
          return []
        } else {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
          this.$message.error(res_message)
          return []
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
