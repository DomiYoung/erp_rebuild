<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <el-row>
        <el-col :span="14">
          <el-input
            v-trim
            v-model="listQuery.template_name"
            placeholder="审批流名称"
            clearable
            style="width: 180px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.modular_name"
            placeholder="业务类型"
            clearable
            style="width: 180px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.create_user_name"
            placeholder="创建人"
            clearable
            style="width: 180px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.page_name"
            placeholder="页面名称"
            clearable
            style="width: 180px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.detail_page_id_name"
            placeholder="详情页面名称"
            clearable
            style="width: 180px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-button
            v-waves
            class="filter-item hasIcon-btn primary-btn"
            type="primary"
            round
            icon="el-icon-search"
            @click="handleFilter"
          >搜索</el-button
          >
        </el-col>
        <el-col :span="10">
          <el-row justify="end" type="flex">
            <el-button
              v-waves
              class="filter-item hasIcon-btn primary-btn"
              type="primary"
              round
              icon="el-icon-plus"
              @click="handleAdd"
            >创建</el-button
            >
          </el-row>
        </el-col>
      </el-row>

      <!-- 表格得查询条件 -->
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="75vh"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    >
      <template slot="trade_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleLink(slotProps.row)"
        >{{ slotProps.row.trade_no }}</a
        >
      </template>
      <template slot="auditor_name" slot-scope="slotProps">
        <div v-if="slotProps.row.auditor_name">
          <el-popover
            :width="slotProps.row.auditor_name.length > 4 ? '270' : '135'"
            placement="left"
            trigger="hover"
          >
            <el-row :gutter="8">
              <el-col
                v-for="(item, index) in slotProps.row.auditor_name"
                :key="index"
                :span="slotProps.row.auditor_name.length > 4 ? 12 : 24"
              >{{ item }}</el-col
              >
            </el-row>
            <span
              v-show="
                slotProps.row.auditor_name &&
                  slotProps.row.auditor_name.length > 1
              "
              slot="reference"
              :class="[
                { colord9: slotProps.row.auditor_name > 0 },
                'primarycolor',
                'cp',
              ]"
            >({{ slotProps.row.auditor_name.length }}){{
              slotProps.row.auditor_name[0]
            }}</span
            >
          </el-popover>
          <span
            v-show="
              slotProps.row.auditor_name &&
                slotProps.row.auditor_name.length == 1
            "
            class="primarycolor cp"
          >{{ slotProps.row.auditor_name[0] }}</span
          >
        </div>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑配置</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleSplLink(activeTableRow)"
        >
          <span
          >编辑审批流
            <b class="colord9">【如审批流已上线，慎重修改，建议新建】</b>
          </span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="goSplLinkOrderList(activeTableRow)"
        >
          <span>查看审批单</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDel(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :title="titleName"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      :closed="closeModal"
      width="650px"
    >
      <el-form
        v-loading="detailLoading"
        ref="sendsure"
        :rules="rules"
        :model="formdata"
        label-position="right"
        label-width="160px"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="审批流名称" prop="template_name">
              <el-input
                v-trim
                v-model="formdata.template_name"
                placeholder="请输入审批流名称"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="业务类型" prop="modular_id">
              <el-select
                v-trim
                v-model="formdata.modular_id"
                value-key="id"
                class="filter-item"
                filterable
                clearable
                placeholder="请选择业务类型"
              >
                <el-option
                  v-for="item in businessTypeList"
                  :key="item.id"
                  :label="item.modular_name"
                  :value="item"
                />
              </el-select>

              <el-button icon="el-icon-more" @click="openBusinessType" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="是否允许撤回" prop="is_revoke" required>
              <el-radio-group v-trim v-model="formdata.is_revoke">
                <el-radio :label="0">否</el-radio>
                <el-radio :label="1">是</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="是否进行提交人和审批人一致的检查"
              prop="is_submit_user_check"
              required
            >
              <el-radio-group v-trim v-model="formdata.is_submit_user_check">
                <el-radio :label="1">否</el-radio>
                <el-radio :label="0">是</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="是否自动去重"
              prop="is_auto_approve"
              required
            >
              <el-radio-group v-model="formdata.is_auto_approve">
                <el-radio :label="0">否</el-radio>
                <el-radio :label="1">是</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="页面路由" prop="page_id" required>
              <el-select
                v-model.trim="formdata.page_id"
                :remote-method="getPgList"
                class="form-select"
                clearable
                filterable
                remote
                placeholder="请输入页面路由(如：/media/promotionSchemeList)"
              >
                <el-option
                  v-for="item in pageRouteList"
                  :key="item.id"
                  :label="item.url"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="页面key" prop="page_parameter_key">
              <el-input
                v-trim
                v-model="formdata.page_parameter_key"
                placeholder="请输入页面key(如：fromToDoList=true)"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="页面详情路由"
              prop="detail_page_id"
              required
            >
              <el-select
                v-model.trim="formdata.detail_page_id"
                :remote-method="getDgList"
                class="form-select"
                clearable
                filterable
                remote
                placeholder="请输入页面详情路由(如：/media/promotionSchemeList)"
              >
                <el-option
                  v-for="item in detailRouteList"
                  :key="item.id"
                  :label="item.url"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="页面详情key"
              prop="detail_page_parameter_key"
              required
            >
              <el-input
                v-trim
                v-model="formdata.detail_page_parameter_key"
                placeholder="请输入页面详情key(如：backPath=changeOrderList&order_id={0}&type=2)"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="业务数据库表名" prop="business_table_name">
              <el-input
                v-trim
                v-model="formdata.business_table_name"
                placeholder="请输入业务数据库表名(如：celeb_promote_package_tbl)"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="逻辑删除标记" prop="logical_deleted_field">
              <el-input
                v-trim
                v-model="formdata.logical_deleted_field"
                placeholder="请输入逻辑删除标记(如：or t.deleted=1)"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark ">
              <el-input
                v-trim
                :rows="3"
                v-model="formdata.remark"
                type="textarea"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeModal">取消</el-button>
        <el-button
          :loading="submitLoading"
          type="primary"
          @click="submitSure"
        >保存</el-button
        >
      </div>
    </el-dialog>
    <Recombination
      ref="Recombination"
      :is-allow-esc-close="false"
      :icon-flag="false"
      :is-show-log="false"
      top="2vh"
      height="600"
      width="1200"
      title="业务类型"
      @handleBeforeClose="handleBeforeClose"
    >
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight"
        >
          <BusinessType
            v-if="recombinationShow"
            :obj-data="objData"
            @handleCloseThat="handleCloseThat"
            @getSelectionData="getSelectionData"
          />
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
import Apis from '@/api/jjFlowModule/jjFlowTemplateList'
import { GetShopByUser, GetBaseData, GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import permission from '@/directive/permission/index.js' // 权限判断指令
import AdvancedSearch from '@/components/AdvancedSearch'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import BusinessType from './components/BusinessType'
import Recombination from '@/components/Recombination'
import Contextmenu from '@/components/Contextmenu'

import { parseTime, amountFormat, addClac, deepClone } from '@/utils/index'

export default {
  name: 'JjFlowTemplateList',
  components: {
    AdvancedSearch,
    CommonTable,
    Recombination,
    BusinessType,
    Contextmenu
  },
  directives: { waves, permission },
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
        direction: '',
        template_name: '',
        modular_name: '',
        create_user_name: ''
      }, // 搜索条件
      fieldConf: {},
      list: [],
      dialogFormVisible: false,
      businessTypeList: [], // 业务类型
      titleName: '新增',
      rules: {
        template_name: [
          { required: true, message: '请输入审批流名称', trigger: 'blur' }
        ],
        page_id: [
          { required: true, message: '请输入页面路由', trigger: 'blur' }
        ],
        detail_page_id: [
          { required: true, message: '请输入详情页路由', trigger: 'blur' }
        ],
        detail_page_parameter_key: [
          { required: true, message: '请输入详情页key', trigger: 'blur' }
        ],
        modular_id: [
          { required: true, message: '请选择业务类型', trigger: 'change' }
        ],
        is_auto_approve: [
          { required: true, message: '请选择', trigger: 'change' }
        ]
        // business_table_name: [
        //   { required: true, message: '请输入业务数据库表名', trigger: 'blur' }
        // ],
        // logical_deleted_field: [
        //   { required: true, message: '请输入逻辑删除标记', trigger: 'blur' }
        // ]
      },
      formdata: {
        template_name: '',
        modular_id: [],
        is_revoke: 0,
        is_submit_user_check: 1,
        is_auto_approve: 0,
        remark: ''
      },
      submitLoading: false,
      objData: {},
      recombinationShow: false, //
      detailLoading: false, //
      pageRouteList: [],
      detailRouteList: []
    }
  },
  computed: {},
  created() {
    // 获取信息
    this.getInfo()
    // 获取业务类型列表
    this.getList()
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,
    parseTime,
    change(e) {
      console.log(e)
    },

    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    rightMenuOperation(rowData) {
      const { row, column, event } = rowData
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表页路由
    getPgList(query) {
      this.getPathByUrl('list', query)
    },
    // 获取详情页路由
    getDgList(query) {
      this.getPathByUrl('detail', query)
    },
    // 动态搜索page
    getPathByUrl(type, query) {
      if (query !== '') {
        Apis.SearchByUrl({
          url: query
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            if (type === 'list') {
              this.pageRouteList = response.data.res_content
            } else {
              this.detailRouteList = response.data.res_content
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        if (type === 'list') {
          this.pageRouteList = []
        } else {
          this.detailRouteList = []
        }
      }
    },
    // 获取列表
    getList(tableQuery = {}) {
      this.listLoading = true
      const listQuery = Object.assign(
        {},
        this.listQuery,
        tableQuery['tableListQuery']
      )
      Apis.GetTemplatePageList(listQuery).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } =
            response.data.res_content
          this.list = [...data_list]
          this.total = total_count
          this.fieldConf = field_conf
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
    async getInfo() {
      this.getBusinessTypeList()
    },
    /**
     * @description: 获取业务类型列表
     * @param {*}
     * @return {*}
     */
    getBusinessTypeList() {
      Apis.GetMappingPageList(this.listQuery).then((response) => {
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } =
            response.data.res_content
          this.businessTypeList = [...data_list]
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 查看详情
     * @param {*} row
     * @return {*}
     */
    handleLink(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'prototypeOrderDetail',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'jjFlowTemplateList'
        }
      })
    },
    /**
     * @description: 跳转到审批流设计界面
     * @param {*} row
     * @return {*}
     */
    handleSplLink(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'jjFlowConfig',
        query: {
          id: row.id,
          name: row.template_name,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'jjFlowTemplateList'
        }
      })
    },
    /**
     * @description: 跳转到对应的审批流订单列表
     * @param {*}
     * @return {*}
     */
    goSplLinkOrderList(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'jjFlowConfigList',
        query: {
          id: row.id,
          key: row.modular_key,
          name: row.template_name,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'jjFlowTemplateList'
        }
      })
    },
    /**
     * @description: 删除
     * @param {*}
     * @return {*}
     */
    handleDel(row) {
      this.$confirm(`确定删除?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Apis.DeleteTemplateById(row.id).then((res) => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
            instance.confirmButtonLoading = false
          }
        }
      }).catch(() => {
        instance.confirmButtonLoading = false
      })
    },
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    handleAdd() {
      this.formdata = this.$options.data().formdata
      this.clearRemoteQuery()
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.$nextTick(() => {
        this.$refs.sendsure.clearValidate()
      })
    },
    /**
     * @description: 编辑
     * @param {*}
     * @return {*}
     */
    handleEdit(row) {
      const _row = { ...row }
      this.dialogFormVisible = true
      this.detailLoading = true
      Apis.GetTemplateDetail({ id: _row.id }).then((response) => {
        this.detailLoading = false
        if (response.data.res_status_code == 0) {
          const res_content = { ...response.data.res_content }
          this.formdata = {}
          this.formdata = res_content
          // 初始化页面路由和详情路由
          this.getPgList(this.formdata.page_route)
          this.getDgList(this.formdata.detail_page_route)
          this.$set(
            this.formdata,
            'modular_id',
            res_content.modular.length > 0 ? res_content.modular[0] : {}
          )
          this.objData = res_content.modular
          this.$nextTick(() => {
            this.$refs.sendsure.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.titleName = '编辑'
    },
    /**
     * @description: 打开业务类型
     * @param {*}
     * @return {*}
     */
    openBusinessType() {
      this.objData = {}
      // this.objData = row;
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
      this.$set(this.objData, 'modular_id', this.formdata.modular_id)
    },
    // 清空远程搜索内容
    clearRemoteQuery() {
      this.pageRouteList = []
      this.detailRouteList = []
    },

    /**
     * @description: 保存模板
     * @param {*}
     * @return {*}
     */
    submitSure() {
      this.$refs['sendsure'].validate((valid) => {
        if (valid) {
          this.submitLoading = true
          const params = {
            ...this.formdata,
            modular_id: [this.formdata.modular_id]
          }
          console.log()
          Apis.SaveTemplate(params).then((response) => {
            this.submitLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.formdata = {}
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    handleBeforeClose() {
      this.recombinationShow = false
      this.objData = {}
    },
    handleCloseThat() {
      this.$refs['Recombination'].handleClose()
      this.objData = {}
      this.recombinationShow = false
      this.getBusinessTypeList()
    },
    /**
     * @description: 关闭弹框
     * @param {*}
     * @return {*}
     */
    closeModal() {
      this.dialogFormVisible = false
      this.detailLoading = false
      this.formdata = {}
    },
    getSelectionData(val) {
      this.$set(this.formdata, 'modular_id', '')
      if (val) {
        const chooseData = {
          modular_name: val.modular_name,
          id: val.id
        }
        this.$set(this.formdata, 'modular_id', chooseData)
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.form-select{
  width:100%
}
</style>
