<template>
  <div class="kol_home">
    <div>
      <!-- 一般方案推广 -->
      <el-button
        v-if="projectType !== 1 && drawerType !== 'detail'"
        :disabled="
          !(Boolean(redPersonDataObj.celebrity_id) && editableTabs.length < 8)
        "
        class="filter-item primary-btn hasIcon-btn pa tabAdd"
        type="primary"
        icon="el-icon-plus"
        @click="handleTabsEdit(null, 'add')"
      >新增平台</el-button>
      <el-tabs
        v-if="projectType !== 1"
        v-model="activeName"
        :addable="false"
        :before-leave="tabLeave"
        type="card"
        class="custom-tabs tabsProject"
        @edit="handleTabsEdit"
        @tab-click="handleClick"
      >
        <el-tab-pane
          v-for="(item, index) in editableTabs"
          :key="item.indexes"
          :label="item.celeb_plateform_name"
          :name="item.indexes"
          :closable="item.is_edit"
        >
          <!-- 1. 不能使用v-if   因为必填校验 需要校验所有tab -->
          <!-- 2. 需要及时向外更新子组件的数据 -->
          <GeneralCategory
            :ref="`editItemComponent_${item.indexes}`"
            :form-loading="formLoading"
            :table-loading="tableLoading"
            :form-data="getFormDataListObj[activeName]"
            :goods-list="getGoodsListListObj[activeName]"
            :settlement-list="getSettlementListObj[activeName]"
            :header-detail-obj="getHeaderDetailObj[activeName]"
            :change-obj="getChangeRecordObj[activeName]"
            :old-goods-list-list="getOldGoodsListSelectObj[activeName]"
            :project-type="
              [undefined, null].includes(projectType)
                ? projectRedType
                : projectType
            "
            :base-info="baseInfo"
            :promote-type-tree="promoteTypeTree"
            :field-conf="field_conf"
            :tax-rate-list="taxRateList"
            :service-content-list="mbList"
            :tabs-item="item"
            :active-name="activeName"
            :index="index"
            :is-edit="item.is_edit"
            :local-remark="localRemark"
            :add-or-change="addOrChange"
            :drawer-type="drawerType"
            :celeb-kol-pickpool-id="celebKolPickpoolId"
            :standard-currency="standardCurrency"
            @sendForm="sendFormHandle"
            @changePlatform="changePlatform"
            @update-remark="updateRemark"
            @update-first-form="firstFormHandle"
          />
        </el-tab-pane>
      </el-tabs>

      <!-- 直播推广 -->
      <div v-else>
        <LiveBroadcast
          v-if="editableTabs.length > 0"
          :ref="`editItemComponent_${editableTabs[0].indexes}`"
          :form-loading="formLoading"
          :table-loading="tableLoading"
          :goods-loading="goodsLoading"
          :form-data="getFormDataListObj[activeName]"
          :goods-list="getGoodsListListObj[activeName]"
          :settlement-list="getSettlementListObj[activeName]"
          :header-detail-obj="getHeaderDetailObj[activeName]"
          :change-obj="getChangeRecordObj[activeName]"
          :project-type="projectType"
          :base-info="baseInfo"
          :promote-type-tree="promoteTypeTree"
          :field-conf="field_conf"
          :tax-rate-list="taxRateList"
          :drawer-type="drawerType"
          :brand-name="brandName"
          :brand-code="brandCode"
          :is-edit="drawerType !== 'detail'"
          :service-content-list="zbvalueList"
          :tabs-item="editableTabs[0]"
          :active-name="activeName"
          @sendForm="sendFormHandle"
          @changePlatform="changePlatform"
        />
      </div>
      <!-- 底部 -->
      <div class="footer flex_between_center">
        <el-form
          ref="formSlots"
          :model="formData"
          :inline="true"
          :disabled="drawerType === 'detail'"
          :rules="rules"
          label-width="80px"
        >
          <el-form-item label="申请人" prop="exec_user_name">
            <el-input
              v-model.trim="formData.exec_user_name"
              disabled
              class="filter-item wth200"
              clearable
              placeholder="请输入"
            />
          </el-form-item>
          <el-form-item label="申请部门" prop="exec_department_id">
            <el-select
              v-model="formData.exec_department_id"
              filterable
              clearable
              placeholder="请选择"
              class="filter-item wth200"
            >
              <el-option
                v-for="item in departmentList"
                :key="+item.id"
                :label="item.name"
                :value="+item.id"
              />
            </el-select>
          </el-form-item>
        </el-form>
        <div v-if="drawerType !== 'detail'" class="submitBtn">
          <el-button
            v-if="[1, 20].includes(row.status) || drawerType === 'add'"
            v-preventReClick
            :loading="submitLoading"
            size="mini"
            class="hasIcon-btn primary-btn"
            type="primary"
            @click="submitForm(1)"
          >保存</el-button>
          <el-button
            v-preventReClick
            :loading="submitLoading"
            size="mini"
            class="hasIcon-btn primary-btn"
            type="primary"
            @click="submitForm(2)"
          >保存并提交审核</el-button>
        </div>
      </div>
    </div>
    <!-- 新增+变更 -->
    <div class="drawer">
      <!-- 选择红人 -->
      <el-drawer
        :visible.sync="drawerAddVisible"
        :append-to-body="true"
        :wrapper-closable="false"
        size="65%"
        direction="rtl"
        style="height: calc(100vh)"
        title="选择红人"
      >
        <AddCom
          v-if="drawerAddVisible"
          ref="AddCom"
          @selectEdit="selectAndEditHandle"
          @selectCopy="selectAndCopy"
        />
      </el-drawer>
    </div>
  </div>
</template>

<script>
import { getNameByValue, deepClone, createUuid } from '@/utils/index'
import GeneralCategory from './GeneralCategory'
import LiveBroadcast from './LiveBroadcast'
import Api from '@/api/platformRecharge/index'
import ApiForm from '@/api/commonPage/commonForm.js'
import AddCom from './AddComponent'
import {
  GetPromoteWorkRecordInfo,
  GetCelebrityPlatformBaseInfo,
  GetProjectProductList,
  GetWorkSettlementList,
  GetEditFieldList,
  GetPromoteTypeTree,
  GetByCelebKolPickpoolId,
  GetWorkSettlementListByCelebKolPickpoolId,
  SelectAndCopyWorkInfo
} from '@/api/kolPurchase/PromotionplanDetail'
import { GetUserListField } from '@/api/erpCommon'
import { debounce } from 'lodash'

export default {
  components: {
    GeneralCategory,
    AddCom,
    LiveBroadcast
  },
  props: {
    projectType: {
      type: Number,
      default: null
    },
    tabsList: {
      type: Array,
      default: () => []
    },
    // 选择行的数据
    row: {
      type: Object,
      default: () => {}
    },
    // 直播---判断是否是新增
    drawerType: {
      type: String,
      default: ''
    },
    // 品牌code
    brandName: {
      type: String,
      default: ''
    },
    // 品牌name
    brandCode: {
      type: String,
      default: ''
    },
    // 公共下拉数据源
    baseInfo: {
      type: Object,
      default: () => {}
    },

    // 服务内容下拉数据源---直播
    zbvalueList: {
      type: Array,
      default: () => []
    },
    mbList: {
      type: Array,
      default: () => []
    },

    // 计算明细--税率
    taxRateList: {
      type: Array,
      default: () => []
    },

    // 币种
    standardCurrency: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      editableTabs: [], // tabs数据
      activeName: '', // 当前选中的tab
      direction: 'rtl', // 抽屉方向
      btnLoading: false, // 按钮loading
      localRemark: '', // 本地推荐理由
      formData: {
        // 表单数据
        exec_department_id: '',
        exec_user_name: ''
      },
      detailsItem: {}, // 每一个tab的详情数据
      saveList: [], // 保存数据
      submitLoading: false, // 提交loading
      tableLoading: false, // 表格loading
      formLoading: false, // 表单loading
      goodsLoading: false, // 商品loading
      drawerAddVisible: false, // 选择红人抽屉
      departmentList: [], // 申请部门
      settlement_list: [], // 结算明细
      id: null,
      getHeaderDetailObj: {}, // 头部数据
      getSettlementListObj: {}, // 结算明细数据
      getGoodsListListObj: {}, // 商品数据
      getFormDataListObj: {}, // 表单数据
      getOldGoodsListSelectObj: {}, // 旧商品数据
      delete_ids: [], // 删除的id
      addOrChange: '', // 添加还是更改
      rules: {
        exec_department_id: [
          {
            required: true,
            message: '请选择申请部门',
            trigger: ['blur', 'change']
          }
        ]
      },
      redPersonDataObj: {}, // 红人数据
      getChangeRecordObj: {}, // 变更记录数据
      package_id: null, // 包id
      oldPlateformId: null, // 旧平台id
      promoteTypeTree: [], // 合作形式
      field_conf: {}, // 表头
      projectId: null, // 项目id
      celebKolPickpoolId: null, // 红人初选池id
      projectRedType: null, // 项目类型
      isFirstEnter: false, // 是否首次进入页面
      workId: null, // 工作id
      firstForm: {}, // 首tab的数据
      lastTimeForm: {} // 该红人的上一次推广信息
    }
  },
  watch: {
    tabsList: {
      handler(newValue) {
        if (newValue && newValue.length > 0) {
          // 初始化tab数据
          this.initialization(newValue)
          // 获取首个tab数据
          this.GetCelebrityPlatformBaseInfoFn()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.projectId = this.row.project_id
    if (this.drawerType !== 'detail') {
      this.getInfo()
    }
    this.getFieldList()
    this.GetPromoteTypeTreeFn()
    if (this.$store.getters.userinfo && this.drawerType !== 'detail') {
      this.formData.exec_user_name =
        this.$store.getters.userinfo.login_id || ''
      this.formData.exec_user_id = this.$store.getters.userinfo.user_id || ''
    }
  },
  methods: {
    debounce,
    deepClone,
    // 初始化tab数据
    initialization(newValue) {
      this.editableTabs = newValue.map((item) => ({
        ...item,
        celebrity_platform_id: String(item.celebrity_platform_id)
      }))

      this.updateActiveTab()
    },

    // 更新当前活跃的Tab
    updateActiveTab() {
      const defaultIndex = this.editableTabs.findIndex(
        (tab) => tab.work_id === '0'
      )
      if (defaultIndex !== -1) {
        this.setActiveTabByIndex(defaultIndex)
      } else {
        this.setActiveTabByIndex(0)
        this.isFirstEnter = true // 标记为首次进入
      }
    },

    // 设置活跃的Tab
    setActiveTabByIndex(index) {
      const tab = this.editableTabs[index]
      if (tab) {
        this.activeName = tab.indexes
        this.redPersonDataObj.celebrity_id = tab.celebrity_id || null
      }
    },
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formData,
              'exec_department_id',
              this.departmentList[0].id
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 获取表头
    getFieldList() {
      const params = {
        function_method:
          this.projectType === 1
            ? 'Jinjia.CELEB.API.CelebPromoteRecord.ZbSettlementList'
            : 'Jinjia.CELEB.API.CelebPromoteRecord.SettlementList'
      }
      GetUserListField(params).then((response) => {
        if (response.data.res_status_code === '0') {
          // 当this.projectType !== 1时，需要将response.data.res_content中的field_list数组结算明细的字段中的demandId字段去掉
          if (this.projectType !== 1) {
            response.data.res_content.field_list = response.data.res_content.field_list.filter(
              (item) => item.field_code !== 'demandId'
            )
          }
          this.$set(this, 'field_conf', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取合作形式
     */
    GetPromoteTypeTreeFn() {
      const params = {
        projectId: this.$route.query.id || this.projectId
      }
      GetPromoteTypeTree(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.promoteTypeTree = res.data.res_content
        }
      })
    },

    // 使用lodash的debounce函数包装你的方法
    GetCelebrityPlatformBaseInfoFn: debounce(function() {
      this.fetchCelebrityPlatformBaseInfo()
    }, 500), // 1秒内多次触发只会执行一次

    // 获取红人平台数据
    fetchCelebrityPlatformBaseInfo() {
      const obj = this.editableTabs.find((v) => v.indexes === this.activeName)
      const params = {
        masterId: obj.celebrity_platform_id,
        workId: obj.work_id
      }
      GetCelebrityPlatformBaseInfo(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.changeExpertInformation(res.data.res_content)
          // 处理发布阶段
          this.publishDefinitionHandle()
        }
      })
    },

    // 处理数据
    changeExpertInformation(res) {
      // 处理头部数据
      const obj = deepClone(res)
      obj.head_img = obj.head_img || ''
      obj.celebrity_platform_name = obj.nick_name || ''
      // 将字段industry_labels和content_labels拼接成一个字段，然后转化为数组label_name_list
      const labels = []
      if (obj.industry_labels) {
        labels.push(obj.industry_labels)
      }
      if (obj.content_labels) {
        labels.push(obj.content_labels)
      }

      // 将 labels 数组中的所有项合并，并使用逗号分隔，然后直接转换为数组
      if (labels.length === 0) {
        obj.label_name_list = null
      } else {
        obj.label_name_list = [...new Set(labels.join(',').split(','))]
      }
      this.$set(this.getHeaderDetailObj, this.activeName, obj)
    },

    // 获取表单详情数据
    GetPromoteWorkRecordInfoFn(id, status) {
      this.formLoading = true
      const params = {
        workId: id
      }
      GetPromoteWorkRecordInfo(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            res.data.res_content.isDealWith = true
            const { project_id } = res.data.res_content
            if (project_id) {
              this.projectId = project_id
            }
            this.detailHandle(res.data.res_content, status)
          }
        })
        .finally(() => {
          this.formLoading = false
        })
    },

    // 选择并复制详情数据
    GetCopyInfoFn(celebrityPlatformId, remark) {
      // 选择并复制接口
      const params = {
        projectId: this.$route.query.id || this.projectId,
        celebrityPlatformId
      }
      SelectAndCopyWorkInfo(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.lastTimeForm = res.data.res_content
          this.lastTimeForm.isDealWith = true
          this.lastTimeForm.publish_definition_value = ''
          this.lastTimeForm.promote_product_id = ''
          this.lastTimeForm.daihuo_goods = []
          this.lastTimeForm.remark = remark
          this.lastTimeForm.cost = ''
          const { project_id } = this.lastTimeForm
          if (project_id) {
            this.projectId = project_id
          }
          if (this.$store.getters.userinfo) {
            this.lastTimeForm.exec_user_name =
              this.$store.getters.userinfo.login_id || ''
            this.lastTimeForm.exec_user_id =
              this.$store.getters.userinfo.user_id || ''
          }
          this.getInfo()
          this.detailHandle(this.lastTimeForm)
        }
      })
    },

    // 红人初选池--表单详情
    GetByCelebKolPickpoolIdFn(celebKolPickpoolId, projectId, project_type) {
      this.formLoading = true
      this.celebKolPickpoolId = celebKolPickpoolId
      this.projectRedType = project_type
      const params = { celebKolPickpoolId, projectId }
      GetByCelebKolPickpoolId(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            const { project_id } = res.data.res_content
            if (project_id) {
              this.projectId = project_id
              // 处理发布阶段
              this.publishDefinitionHandle()
              this.GetPromoteTypeTreeFn(project_id)
            }
            res.data.res_content.isDealWith = true
            this.detailHandle(res.data.res_content)
            this.GetProjectProductListFn()
            // 处理发布阶段
          }
        })
        .finally(() => {
          this.formLoading = false
        })
    },

    // 红人初选池--表单详情
    GetWorkSettlementListByCelebKolPickpoolIdFn(celebKolPickpoolId) {
      this.tableLoading = true
      const params = {
        celebKolPickpoolId
      }
      GetWorkSettlementListByCelebKolPickpoolId(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            this.$set(
              this.getSettlementListObj,
              this.activeName,
              res.data.res_content
            )
          }
        })
        .finally(() => {
          this.tableLoading = false
        })
    },

    // 处理发布阶段
    detailHandle(data, status) {
      // 推荐理由处理
      const {
        remark,
        exec_department_id,
        exec_user_id,
        exec_user_name,
        exec_department_name
      } = data
      if (!this.localRemark) {
        this.localRemark = remark
      }
      // 部门回显
      if (this.drawerType === 'detail') {
        // 部门处理
        this.departmentList = [
          {
            id: exec_department_id,
            name: exec_department_name
          }
        ]
      }
      // 表单数据处理
      if (['edit', 'detail'].includes(this.drawerType)) {
        this.$set(this.formData, 'exec_department_id', exec_department_id)
        this.$set(this.formData, 'exec_user_id', exec_user_id)
        this.$set(this.formData, 'exec_user_name', exec_user_name)
      }
      // 变更状态调用变更记录接口
      // 是否调用判断是否可以编辑的接口 1、20状态不可编辑 0、10、15、20状态可编辑
      if (![1, 20].includes(data.status) && [0, 10, 15, 20].includes(data.order_status) && status === 'first') {
        this.GetEditFieldListHandle(data.id)
      }

      const item = this.editableTabs.find((v) => v.indexes === this.activeName)
      if (![1, 20].includes(data.status) && item.is_edit && status !== 'first') {
        this.GetEditFieldListHandle(item.work_id)
      }

      const obj = { ...this.formData, ...data }
      this.$set(this.getFormDataListObj, this.activeName, obj)
      // 表格数据获取
      const { package_id, celebrity_id } = this.redPersonDataObj
      if (!package_id || !celebrity_id) {
        const { package_id, celebrity_id } = data
        this.redPersonDataObj.package_id = package_id
        this.redPersonDataObj.celebrity_id = celebrity_id
      }
    },

    /**
     * @description: 获取方案下商品列表
     */
    GetProjectProductListFn(id, package_id) {
      this.goodsLoading = true
      if (package_id) {
        this.redPersonDataObj.package_id = package_id
      }
      const params = {
        project_id:
          this.$route.query.id || this.row.project_id || this.projectId,
        id: id || 0
      }
      GetProjectProductList(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            this.$set(
              this.getGoodsListListObj,
              this.activeName,
              res.data.res_content
            )
            const isCheckList = res.data.res_content.filter((v) => v.is_check)
            this.$set(
              this.getOldGoodsListSelectObj,
              this.activeName,
              isCheckList
            )
          }
        })
        .finally(() => {
          this.goodsLoading = false
        })
    },

    // 获取表单详情数据
    GetWorkSettlementListFn(id) {
      this.id = id
      this.tableLoading = true
      const params = {
        workId: id
      }
      GetWorkSettlementList(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            this.$set(
              this.getSettlementListObj,
              this.activeName,
              res.data.res_content
            )
          }
        })
        .finally(() => {
          this.tableLoading = false
        })
    },

    // 获取变更记录数据--控制页面元素是否可以编辑数据
    GetEditFieldListHandle(id) {
      const params = {
        workId: id
      }
      GetEditFieldList(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            this.processEditFieldList(res.data.res_content, id)
          }
        })
        .finally(() => {
          this.tableLoading = false
        })
    },

    // 是否可以编辑逻辑处理
    processEditFieldList(content, id) {
      // 处理数据
      const { work_field, work_product_field, work_settlement_field } = content
      const transformedObj1 = this.transformFieldList(work_field[id])
      const transformedObj3 = this.transformFieldMap(work_settlement_field)
      let transformedObj2 = []
      // 如果方案类型是直播的方案类型，需要参考transformedObj3的方式处理商品数据
      if (this.projectType === 1) {
        transformedObj2 = this.transformFieldMap(work_product_field)
      } else {
        transformedObj2 = Object.keys(work_product_field).map((key) =>
          Number(key)
        )
      }
      const obj = {
        work_field: transformedObj1,
        work_product_field: transformedObj2,
        work_settlement_field: transformedObj3
      }
      this.$set(this.getChangeRecordObj, this.activeName, obj)
    },

    // 处理表单是否可编辑
    transformFieldList(list) {
      if (!list) {
        return []
      }
      return list.map((v) => v.field_key)
    },

    // 处理结算明细列表是否可编辑
    transformFieldMap(fieldMap) {
      return Object.keys(fieldMap).reduce((acc, key) => {
        acc[key] = fieldMap[key].map((item) => item.field_key)
        return acc
      }, {})
    },

    // 标签切换前校验
    tabLeave(activeName, oldActiveName) {
      if (this.editableTabs.length > 0) {
        if (this.isFirstEnter && activeName === this.editableTabs[0].indexes) {
          this.isFirstEnter = false
        } else {
          // 判断表单loading和表格loading是否加载完成,如果没有加载完成则提示
          if (this.formLoading || this.tableLoading) {
            this.$message({
              type: 'warning',
              message: '数据加载中，请稍后再试'
            })
            return false
          } else {
            return true
          }
        }
      }
    },
    // 标签切换
    handleClick() {
      this.tabsChange()
    },

    tabsChange(status) {
      // status:判断该标签是否已经获取过数据
      if (!this.editableTabs.length) {
        return
      }
      const item = this.editableTabs.find((v) => v.indexes === this.activeName)
      // 没有调用过的标签，调用
      if (!item.loadStatus) {
        item.loadStatus = true
        this.GetProjectProductListFn(item.work_id)
        this.GetPromoteWorkRecordInfoFn(item.work_id, status)
        this.GetCelebrityPlatformBaseInfoFn()
        this.GetWorkSettlementListFn(item.work_id)
      }
    },

    // 辅助函数：处理表单验证
    validateForm() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            resolve(true)
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },

    // 辅助函数：处理 API 调用
    handleApiCall(type, formData) {
      const params = {
        module: 'celeb',
        params: { ...formData }
      }

      return ApiForm[
        type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'
      ](params)
    },

    // 辅助函数：显示消息
    showMessage(type, message) {
      this.$message({
        type: type,
        message: message,
        customClass: 'custom-message'
      })
    },

    // 保存 保存并提交审批
    async submitForm(type) {
      try {
        await this.validateForm()
        this.saveList = []
        const valid = await this.validateAll()
        if (!valid) {
          this.showMessage('error', '必填校验失败，请检查必填项的填写')
          return
        }
        this.submitLoading = true
        const data_list = this.saveList
        const delete_ids = this.delete_ids
        const formData = {
          DocModel: 'CelebPromoteRecordModule',
          FormData: JSON.stringify({ data_list, delete_ids })
        }

        const response = await this.handleApiCall(type, formData)
        if (response.data.res_status_code === '0') {
          this.showMessage('success', '保存成功')
          this.$emit('finsh')
        } else {
          this.showMessage('error', response.data.res_message)
        }
      } catch (error) {
        this.showMessage('error', error.message)
      } finally {
        this.submitLoading = false
      }
    },

    // 必填校验
    validateAll() {
      // 根据status只获取已访问的组件的引用
      const visitedComponents = this.editableTabs
        .filter((tab) => tab.loadStatus && tab.is_edit) // 只校验已经加载过的组件
        .map((tab) => this.$refs[`editItemComponent_${tab.indexes}`])
        .filter((comp) => comp) // 确保组件实例存在

      const validations = visitedComponents.map((component) =>
        // projectType === 1 直播只有一个，所有直接调用
        this.projectType === 1
          ? component.validateAll()
          : component[0].validateAll()
      )

      return Promise.all(validations)
        .then(() => {
          return true
        })
        .catch(() => {
          return false
        })
    },

    // 保存数据处理
    sendFormHandle(data) {
      data.exec_department_id = this.formData.exec_department_id
      data.exec_user_id = this.formData.exec_user_id
      // 方案id
      data.project_id = this.$route.query.id || this.projectId
      // 红人初选池id
      data.celeb_kol_pickpool_id = this.celebKolPickpoolId
      // 包信息
      if (this.redPersonDataObj.package_id) {
        data.package_id = this.redPersonDataObj.package_id
      }

      // 判断推荐理由
      if (!data.remark && this.localRemark) {
        data.remark = this.localRemark
      }
      this.detailsItem = data
      // saveList：入参信息
      this.saveList.push(this.detailsItem)
    },

    addTabsFn(type) {
      this.drawerAddVisible = true
      this.$nextTick(() => {
        this.$refs.AddCom.openHandle(this.redPersonDataObj, type)
      })
    },

    // tabs编辑
    handleTabsEdit(targetName, action) {
      if (action === 'add') {
        // 获取到首次标签数据
        if (!this.firstForm.purchase_type_value) {
          this.$refs[
            `editItemComponent_${this.editableTabs[0].indexes}`
          ][0].firstFormData()
        }
        this.addOrChange = 'add'
        this.addTabsFn()
      } else if (action === 'remove') {
        //     /* 1. 拿到删除标签对应的下标
        //        2. 将删除标签对应的work_id存入到入参中
        //        3. 在editableTabs中删除该标签数据
        //        4. 将当前选中更换为 删除标签的前一个标签 如果是第一个，就更换为删除后数据的第一个
        //     */
        if (this.editableTabs.length === 1) {
          this.$message({
            type: 'warning',
            message: '请保留一条有效数据'
          })
          return
        }
        // 删除标签
        this.$confirm('确定要删除?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.handleRemoveTab(targetName)
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消'
            })
          })
      }
    },

    // 删除tabs
    handleRemoveTab(targetName) {
      const tabIndex = this.editableTabs.findIndex(
        (tab) => tab.indexes === targetName
      )
      if (tabIndex !== -1) {
        const tab = this.editableTabs[tabIndex]
        if (tab.work_id !== '0') {
          this.delete_ids.push(tab.work_id)
        }

        if (this.getFormDataListObj[targetName]) {
          this.deleteOldHandle(targetName)
        }

        // 更新选中的标签
        this.updateActiveTabHandle(targetName, tabIndex)

        // 删除对应的标签
        this.editableTabs.splice(tabIndex, 1)
      }
    },

    // 更新选中的标签
    updateActiveTabHandle(targetName, tabIndex) {
      if (this.activeName === targetName) {
        const nextTab =
          this.editableTabs[tabIndex + 1] || this.editableTabs[tabIndex - 1]
        this.activeName = nextTab ? nextTab.indexes : ''
        this.isFirstEnter = true
        this.tabsChange()
      }
    },

    // 选择红人信息
    selectAndEditHandle(row) {
      this.addTabs(row, 'edit')
    },

    // 选择并复制
    selectAndCopy(row) {
      this.addTabs(row, 'copy')
    },

    // 发布阶段
    publishDefinitionHandle() {
      this.$nextTick(() => {
        const id = this.$route.query.id || this.projectId
        if (
          this.projectType !== 1 &&
          this.$refs[`editItemComponent_${this.activeName}`] &&
          this.$refs[`editItemComponent_${this.activeName}`][0]
        ) {
          this.$refs[
            `editItemComponent_${this.activeName}`
          ][0].publishDefinitionFn(id)
        }
      })
    },

    // 前端产生tabs
    addTabs(row, type) {
      // 关闭抽屉组件
      this.drawerAddVisible = false
      // 获取平台名称，若不存在则使用平台代码
      const platformName =
        getNameByValue(
          this.baseInfo.cele_plateform_code,
          row.platform_code,
          'value',
          'name'
        ) || row.platform_code

      // 构建新的tab对象
      const newTab = {
        work_id: '0',
        indexes: createUuid(8, 16), // 生成唯一标识
        celebrity_platform_id: row.id.toString(),
        celeb_plateform_code: row.platform_code,
        celeb_plateform_name: platformName,
        celebrity_id: row.celebrity_id,
        loadStatus: true,
        is_edit: true,
        project_id: this.$route.query.id || this.projectId
      }
      // 判断是添加还是更改tabs
      if (this.addOrChange === 'add') {
        // 添加新的tab到数组
        this.editableTabs.push(newTab)
        // 设置活动的tab为新添加的tab
        this.activeName = newTab.indexes
        // 获取项目产品列表
        this.GetProjectProductListFn()
        // 处理发布阶段
        this.publishDefinitionHandle()
        // 选择并编辑
        if (type === 'edit' && this.firstForm) {
          // 复制首个tab数据
          this.$set(this.getFormDataListObj, newTab.indexes, this.firstForm)
          this.$set(
            this.getGoodsListListObj,
            newTab.indexes,
            this.firstForm.goods_list
          )
        } else {
          this.GetCopyInfoFn(row.id)
        }
      } else {
        // 更新当前活动的tab信息
        const index = this.editableTabs.findIndex(
          (tab) => tab.indexes === this.activeName
        )
        this.handlePlatformChange(this.oldPlateformId, newTab.indexes, index)
        if (index !== -1) {
          this.editableTabs[index] = newTab
          this.activeName = this.editableTabs[index].indexes
        }
      }
      // 获取名人平台基础信息
      this.GetCelebrityPlatformBaseInfoFn()
    },

    // 更换平台，处理数据
    handlePlatformChange(oldId, newId, index) {
      // 检查旧ID是否有对应的数据
      const item = this.editableTabs[index]
      // 获取当前数据
      const obj =
        this.projectType === 1
          ? this.$refs[`editItemComponent_${item.indexes}`].getSettlementList()
          : this.$refs[
              `editItemComponent_${item.indexes}`
          ][0].getSettlementList()

      if (Object.keys(obj).length > 0) {
        // 复制旧平台数据到新ID
        this.$set(this.getFormDataListObj, newId, obj)
        this.$set(this.getGoodsListListObj, newId, obj.goods_list)
        this.$set(
          this.getOldGoodsListSelectObj,
          newId,
          this.getOldGoodsListSelectObj[oldId]
        )
        this.$set(this.getSettlementListObj, newId, [])
        this.$nextTick(() => {
          // 设置活动的tab为新添加的tab
          this.activeName = newId
        })
      }
      // 删除旧ID的数据
      this.deleteOldHandle(oldId)
    },

    // 删除旧的数据
    deleteOldHandle(oldId) {
      this.$delete(this.getFormDataListObj, oldId)
      this.$delete(this.getGoodsListListObj, oldId)
      this.$delete(this.getSettlementListObj, oldId)
      this.$delete(this.getHeaderDetailObj, oldId)
      this.$delete(this.getOldGoodsListSelectObj, oldId)
    },

    // 变更平台
    changePlatform() {
      this.addOrChange = 'change'
      this.oldPlateformId = this.activeName
      this.addTabsFn('change')
    },
    // 同步推荐理由
    updateRemark(data) {
      this.localRemark = data
    },
    // 同步首次表单数据
    firstFormHandle(data) {
      this.$set(this, 'firstForm', { ...data })
    }
  }
}
</script>

<style lang="scss" scoped>
.tabsProject {
  font-size: 12px;
  /deep/ .el-tabs__item {
    line-height: 25px !important;
    height: 25px;
  }
  /deep/.el-tabs__header {
    margin: 0;
  }
}

.submitBtn {
  margin-bottom: 18px;
}
.footer {
  position: absolute;
  background-color: #fff !important;
  bottom: 0;
  height: 60px;
  z-index: 10;
  width: 97%;
}
/deep/.el-drawer__body {
  overflow: visible;
  padding: 0px 20px;
  margin-top: -15px;
}
.tabAdd {
  top: 40px;
  right: 20px;
  z-index: 10;
}
</style>
<style lang="scss">
.custom-message
  {.el-message__content {
    max-width: 500px;
    overflow: hidden;
    word-break: break-word;
    white-space: normal;
  }}
</style>
