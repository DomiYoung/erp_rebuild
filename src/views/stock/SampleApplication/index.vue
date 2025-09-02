<template>
  <div>
    <div class="padding-10-container app-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-model="listQuery.apply_no" v-trim placeholder="申请单号" clearable filterable class="filter-item wth200" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.purpose_id"
              :remote-method="remotePurposeList"
              remote
              multiple
              collapse-tags
              clearable
              class="filter-item wth180"
              placeholder="目的"
              filterable
            >
              <el-option
                v-for="item in purposeList"
                :key="item.id"
                :label="item.purpose"
                :value="item.id"
              />
            </el-select>
            <el-select
              v-model="listQuery.use_id"
              :remote-method="remoteUseList"
              remote
              multiple
              collapse-tags
              clearable
              class="filter-item wth200"
              placeholder="用途名称"
              filterable
            >
              <el-option
                v-for="item in useList"
                :key="item.id"
                :label="item.use"
                :value="item.id"
              />
            </el-select>
            <el-input v-model="listQuery.apply_user_name" v-trim placeholder="申请人员" clearable filterable class="filter-item wth120" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.status"
              clearable
              multiple
              collapse-tags
              class="filter-item wth150"
              placeholder="单据状态"
              filterable
              @keyup.enter.native="handleFilter"
            >
              <el-option v-for="item in baseInfo.MapleStatus" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-cascader
              v-model="listQuery.department_id"
              :props="defaultDeptProps"
              class="filter-item wth300"
              collapse-tags
              :options="deptOptions"
              placeholder="需求部门"
              clearable
            />
            <el-select
              v-model="listQuery.cost_center_no"
              :remote-method="remoteCostCenter"
              remote
              multiple
              collapse-tags
              clearable
              class="filter-item wth230"
              placeholder="成本中心"
              filterable
            >
              <el-option
                v-for="item in costCenterList"
                :key="item.cost_center_no"
                :label="item.cost_center_name"
                :value="item.cost_center_no"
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
                round
                type="primary"
                icon="el-icon-plus"
                @click="handleCreate"
              >新增</el-button>
              <el-dropdown>
                <el-button class="filter-item" :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':''">
                  导出<i class="el-icon-arrow-down el-icon--right"></i>
                </el-button>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item icon="el-icon-download" @click.native="handleExport(`MapleGoodsSampleApplyPageList`)">整单导出</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-download" @click.native="handleExport(`MapleGoodsSampleApplyTradeExport`)">收货明细导出</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-download" @click.native="handleExport(`MapleGoodsSampleApplyTradeGoodsExport`)">商品明细导出</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </div>
          </div>
          <div slot="searchList" class="filter-container">
            <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="是否跨境">
                    <el-select
                      v-model="listQuery.is_cross_border"
                      clearable
                      class="filter-item wth100"
                      placeholder="是否跨境"
                      filterable
                      @keyup.enter.native="handleFilter"
                    >
                      <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="item.value" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="转单状态">
                    <el-select
                      v-model="listQuery.tranfer_status"
                      clearable
                      class="filter-item wth120"
                      placeholder="转单状态"
                      filterable
                      @keyup.enter.native="handleFilter"
                    >
                      <el-option v-for="item in baseInfo.trans_status" :key="item.value" :label="item.name" :value="item.value" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="商品种类">
                    <span class="flex_between_center">
                      <el-input v-model="listQuery.goods_category_num_start" clearable placeholder="请输入" @input="value => listQuery.goods_category_num_start = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                      <span class="pd0_10"> 至 </span>
                      <el-input v-model="listQuery.goods_category_num_end" clearable placeholder="请输入" @input="value => listQuery.goods_category_num_end = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                    </span>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="商品数量">
                    <span class="flex_between_center">
                      <el-input v-model="listQuery.goods_num_start" clearable placeholder="请输入" @input="value => listQuery.goods_num_start = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                      <span class="pd0_10"> 至 </span>
                      <el-input v-model="listQuery.goods_num_end" clearable placeholder="请输入" @input="value => listQuery.goods_num_end = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                    </span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="申请总额">
                    <span class="flex_between_center">
                      <el-input v-model="listQuery.goods_amount_start" clearable placeholder="请输入" @input="value => listQuery.goods_amount_start = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                      <span class="pd0_10"> 至 </span>
                      <el-input v-model="listQuery.goods_amount_end" clearable placeholder="请输入" @input="value => listQuery.goods_amount_end = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                    </span>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="发货地址数量">
                    <span class="flex_between_center">
                      <el-input v-model="listQuery.receiver_address_num_start" clearable placeholder="请输入" @input="value => listQuery.receiver_address_num_start = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                      <span class="pd0_10"> 至 </span>
                      <el-input v-model="listQuery.receiver_address_num_end" clearable placeholder="请输入" @input="value => listQuery.receiver_address_num_end = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                    </span>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="单个地址成本">
                    <span class="flex_between_center">
                      <el-input v-model="listQuery.single_address_amount_start" clearable placeholder="请输入" @input="value => listQuery.single_address_amount_start = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                      <span class="pd0_10"> 至 </span>
                      <el-input v-model="listQuery.single_address_amount_end" clearable placeholder="请输入" @input="value => listQuery.single_address_amount_end = handleInput(value, 0)" @keyup.enter.native="handleFilter" />
                    </span>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="">
                    <el-checkbox v-model="listQuery.is_warning" :true-label="1" :false-label="0">触发下单预警</el-checkbox>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </AdvancedSearch>

        <CommonTable
          ref="table"
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="visible ? `calc(100vh - ${bottomPopoverHeight + 190}px)` : `${tableHeight}px`"
          style="padding-top:10px"
          @rightMenuOperation="rightMenuOperation"
          @rowClick="handleRowClick"
          @refresh="getList"
        >
          <!-- 转单状态 -->
          <template slot="tranfer_status_name" slot-scope="scope">
            <span v-if="+scope.row.tranfer_status === 1" style="color: #3baf44">
              {{ scope.row.tranfer_status_name }}
            </span>
            <!-- Tooltip 提示信息  -->
            <el-tooltip
              :disabled="!scope.row.remark && +scope.row.tranfer_status === 2"
              :content="scope.row.remark"
              placement="top-start"
              effect="dark"
            >
              <span v-if="+scope.row.tranfer_status === 2" style="color: red">
                {{ scope.row.tranfer_status_name }}
              </span>
            </el-tooltip>
          </template>
        </CommonTable>
        <Contextmenu ref="menu" :offset-y="30">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
              <span>查看</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="+activeTableRow.tranfer_status === 2 && +activeTableRow.status === 20" size="mini" icon="el-icon-document" @click.native="handlePushOrder(activeTableRow)">
              <span>下推订单</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </div>
    </div>
    <!-- 底部明细表 -->
    <div class="pd0_10">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="body" class="table-wrapper">
          <CommonTable
            ref="commonTable"
            :list="DetailList"
            :list-query="detailListQuery"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-80"
            :total="DetailTotal"
            :list-loading="detailsListLoading"
            :selection="false"
            :field-conf="detail_field_conf"
            @refresh="getDetailList"
          />
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch' // 搜索组件
import Contextmenu from '@/components/Contextmenu' // 右键菜单
import Apis from '@/api/commonPage/commonList.js'
import baseConfigApis from '@/api/ypOrder/baseConfig'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { debounce } from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import BottomPopover from '@/components/BottomPopover'
import {
  PushOrder,
  GetDepartmentIdsByUserId
} from '@/api/ypOrder/sampleApplicationApi'
export default {
  name: 'SampleApplication',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    BottomPopover
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin, commonMixin],
  props: {},
  data() {
    return {
      exportExcelFlag: false, // 导出excel时间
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
      purposeList: [],
      useList: [],
      deptOptions: [],
      function_method: 'MapleGoodsSampleApplyPageList',
      fieldList: [],
      defaultDeptProps: {
        multiple: true,
        value: 'dept_id',
        label: 'dept_name',
        children: 'children_list',
        checkStrictly: true
      },
      costCenterList: [],
      visible: false,
      bottomPopoverHeight: 230,
      clientHeight: 680,
      activeTableRow: {}, // 当前选中数据（点击到列表的行数据）
      detailListQuery: {
        page_size: 999,
        page_no: 1
      },
      DetailList: [],
      DetailTotal: 0,
      detailsListLoading: false,
      detail_function_method: 'MapleGoodsSampleApplyAddEditDetailTrade',
      initFieldList: [],
      detail_field_conf: {},
      // 是否具有查看 【申请总额】的权限
      readAmountPower: checkPermissionByMeta('readAmountPower', this.$route.meta.page_functions) === '9'
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    this.initData()
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,

    /**
     * @description: 获取初始化信息
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('common_bool,MapleStatus,trans_status') || {} // 使用混入方法并处理返回结果

      await baseConfigApis.GetDeptList({ is_query: 0 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.deptOptions = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 获取初始化表头
      this.$set(this, 'fieldList', await this.getUserFieldList(this.function_method))
      this.$set(this, 'initFieldList', await this.getUserFieldList(this.detail_function_method))

      // 处理表头
      this.$set(this.field_conf, 'field_list', this.formatFieldList(this.fieldList))
      this.$set(this.detail_field_conf, 'field_list', this.formatFieldList(this.initFieldList))
    },

    /**
     * @description: 格式化表头
     * @param {*} fieldList
     * @return {*}
     */
    formatFieldList(fieldList) {
      let field_lists = [...fieldList]

      // 当没有 readAmountPower 权限的时候，不展示 商品金额  和 单个地址成本
      if (!this.readAmountPower) {
        field_lists = field_lists.filter(item => item.field_code !== 'goods_amount' && item.field_code !== 'single_address_amount')
      }

      return field_lists
    },

    /**
     * @description: 关联目的的远程下拉
     * @param {*} query
     * @return {*}
     */
    remotePurposeList(query) {
      if (query) {
        this.GetPurposeList(query)
      } else {
        this.purposeList = []
      }
    },

    GetPurposeList: debounce(async function(query) {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MapGoodsSampleApplyList',
          queryName: 'MapGoodsSamplePurposeConfigList',
          Query: {
            purpose: query
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }

        const res = await Apis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.purposeList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 用途名称的远程下拉
     * @param {*} query
     * @return {*}
     */
    remoteUseList(query) {
      if (query) {
        this.GetUseList(query)
      } else {
        this.useList = []
      }
    },

    GetUseList: debounce(async function(query) {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MapGoodsSampleApplyList',
          queryName: 'MapGoodsSampleUseList',
          Query: {
            use: query
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }

        const res = await Apis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.useList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 成本中心的远程下拉
     * @param {*} query
     * @return {*}
     */
    remoteCostCenter(query) {
      if (query) {
        this.GetCostCenterList(query)
      } else {
        this.useList = []
      }
    },

    GetCostCenterList: debounce(async function(query) {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MainDataCostCenter',
          queryName: 'GetCostCenterList',
          Query: {
            cost_center_name: query
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'erp',
          params: { ...params }
        }

        const res = await Apis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.costCenterList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 清空搜索条件
     * @return {*}
     */
    clearQuery() {
      // 定义需要重置的属性和它们的默认值
      const resets = {
        'is_cross_border': '',
        'tranfer_status': '',
        'goods_category_num_start': '',
        'goods_category_num_end': '',
        'goods_num_start': '',
        'goods_num_end': '',
        'goods_amount_start': '',
        'goods_amount_end': '',
        'receiver_address_num_start': '',
        'receiver_address_num_end': '',
        'single_address_amount_start': '',
        'single_address_amount_end': '',
        'is_warning': 0
      }

      // 循环设置默认值
      Object.keys(resets).forEach(key => {
        this.$set(this.listQuery, key, resets[key])
      })

      this.handleFilter()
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
     * @description: 取勾选的部门当前id 即 勾选组件数组的最后一个元素id
     * @param {*} departmentIds
     * @return {*}
     */
    extractLastDepartmentId(departmentIds) {
      if (!Array.isArray(departmentIds)) {
        return [] // 如果不是数组，返回空数组
      }
      return departmentIds.map(department => department[department.length - 1])
    },

    /**
     * @description: 初始化数据
     */
    async initData() {
      await this.GetDepartmentIdsByUserId()
      await this.getList()
    },

    /**
      * @description: 获取部门通过用户
      * @param {type}
      * @return {type}
      */
    async GetDepartmentIdsByUserId() {
      try {
        const params = {
          user_id: this.$store.getters.userinfo.user_id
        }
        const res = await GetDepartmentIdsByUserId(params)
        if (res.data.res_status_code === '0') {
          this.listQuery.department_ids = res.data.res_content.ids && res.data.res_content.ids.length ? res.data.res_content.ids.join(',') : ''
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('获取部门信息失败')
      }
    },

    /**
      * @description: 列表
      * @param {type}
      * @return {type}
      */
    async getList() {
      try {
        this.listLoading = true
        let listQuery = Object.assign({}, this.listQuery)
        // 处理部门id
        listQuery.department_id = this.extractLastDepartmentId(listQuery.department_id)
        // 处理数组转字符串
        listQuery = this.onConvertArraysToStrings(listQuery)

        const { page_size, page_no, ...Query } = listQuery
        const PageInfo = {
          page_size,
          page_no
        }
        const params = {
          DocModel: 'MapGoodsSampleApplyList',
          queryName: 'MapleGoodsSampleApplyPageList',
          Query: Query,
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }
        const res = await Apis.GetDocumentPageList(paramsObj)
        if (res.data.res_status_code === '0') {
          const { data_list, total_count } = res.data.res_content
          this.list = data_list
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('获取列表数据失败')
      } finally {
        this.listLoading = false
      }
    },

    /**
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    handleRowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.visible = true
      // 查询明细数据
      this.getDetailList()
    },

    /**
     * @description: 查询明细数据
     * @param {*} row id
     * @return {*}
     */

    getDetailList() {
      this.detailsListLoading = true
      const params = {
        DocModel: 'MapGoodsSampleApplyList',
        queryName: 'MapleGoodsSampleApplyAddEditDetailTrade',
        page_size: this.detailListQuery.page_size,
        page_no: this.detailListQuery.page_no,
        Query: {
          id: this.activeTableRow.id
        }
      }
      const paramsObj = {
        module: 'maple',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.DetailList = list
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 创建新的样品申请单
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: '/stock/SampleApplication/createSampleApplication',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backPath: '/stock/sampleApplication'
        }
      })
    },

    /**
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(activeTableRow) {
      this.$router.push({
        name: 'sampleApplicationDetail',
        query: {
          id: activeTableRow.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          backPath: this.$route.path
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
    /**
      * 初始化并执行导出 Excel 的操作。
      * @param {string} topRightSlotData - 插槽数据
      * @param {string} queryName - 查询名称，指定用于导出的查询配置。
      * @return {void}
      */
    handleExport(queryName) {
      const { page_size, page_no, ...restQuery } = this.listQuery
      // 处理部门id
      restQuery.department_id = this.extractLastDepartmentId(restQuery.department_id)
      // 处理数组转字符串
      // 使用来自 commonMixin 混入的 onConvertArraysToStrings 方法
      const query = this.onConvertArraysToStrings(restQuery)
      const exportParams = {
        module: `maple`,
        DocModel: 'MapGoodsSampleApplyList',
        queryName,
        Query: query,
        page_size,
        page_no
      }
      // 使用来自 commonMixin 混入的 onExportExcel 方法
      this.onExportExcel(exportParams)
    },

    /**
     * @description: 下推订单
     * @return {*}
     */
    async handlePushOrder(activeTableRow) {
      try {
        // 显示确认对话框
        await this.$confirm('确定是否下推订单！！！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        // 调用删除 API
        const res = await PushOrder({ id: activeTableRow.id })

        // 处理响应
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '下推成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (error) {
        // 处理用户取消操作或 API 调用错误
        if (error !== 'cancel') {
          this.$message.error('下推操作失败')
        }
      }
    }
  }
}
</script>

