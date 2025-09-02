<!-- 调拨申请单detail -->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <tag v-if="baseInfo.transferapplyOrderStatus" :scene="changeType(formdata,baseInfo.transferapplyOrderStatus,'status',['name','style_label'])[1] ">{{ changeType(formdata,baseInfo.transferapplyOrderStatus,'status',['name','style_label'])[0] }}</tag>
                <span v-if="flag!=3">
                  <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="saveTransferApplyForOrder(1)">保存</el-button>
                  <el-button v-waves :loading="saveAndPushLoading" size="mini" class="primary-btn" type="primary" @click="saveTransferApplyForOrder(2)">保存并提交审批</el-button>
                  <el-button type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                </span>
                <span v-if="flag==3">
                  <el-button v-waves v-if="formdata.status=='0'" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                  <el-button v-waves v-if="formdata.status=='0'" :loading="pushLoading" class="primary-btn hasIcon-btn" size="mini" type="primary" @click="onSubmitCheck">提交审批</el-button>
                  <el-button v-waves v-if="approvePermissionData.is_revoke && formdata.status=='1'" :loading="revokeLoading" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="revokeCheck">撤回</el-button>
                  <el-button v-waves v-if="formdata.status == '3'" class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-s-promotion" @click="handlePushWdt">推送旺店通</el-button>
                </span>
              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div class="flex_center_center">
                  <el-dropdown v-if="flag==3" trigger="click" placement="bottom-start">
                    <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item icon="el-icon-document-copy" @click.native="getDetailforCopy">复制</el-dropdown-item>
                      <el-dropdown-item v-if="formdata.status==0" icon="el-icon-close" @click.native="handleNullify">删除</el-dropdown-item>
                      <el-dropdown-item v-if="formdata.status==2||formdata.status==3" icon="el-icon-delete" @click.native="handleNullify">作废</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </el-col>
              <el-col v-if="flag==3" :span="8">
                <div class="flex_end_center pd0_5">
                  <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                  <ApproveBtnGroup v-if="approvePermissionData.is_reciew" ref="ApproveBtnGroup" :id="detailId" :modular_key="modular_key" :back-btn-disable="true" :is-show-btn="approvePermissionData.is_reciew" parent-component-name="TransferApplyOrderDetail" @spBtnOprFunc="spBtnOprFunc" />
                  <DetailPreNextBtn
                    v-if="flag==3"
                    :btn-prev="btnPrev"
                    :btn-next="btnNext"
                    :cannot-tab-change="loading || jjflowModalIsShow"
                    @handleArrowDown="handleArrowDown"
                    @handleArrowUp="handleArrowUp" />
                </div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row class="form-main-body-class">
                  <el-row :gutter="20">
                    <el-col :span="8">
                      <el-form-item label="申请单号" prop="apply_no">
                        <el-input v-model.trim="formdata.apply_no" class="border_trans" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="源仓库" prop="in_warehouse_no">
                        <el-select
                          v-model.trim="formdata.in_warehouse_no"
                          :disabled="flag == 3"
                          class="w100"
                          filterable
                          clearable
                          placeholder="请选择源仓库">
                          <el-option v-for="item in wareshouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="目标仓库" prop="out_warehouse_no">
                        <el-select
                          v-model.trim="formdata.out_warehouse_no"
                          :disabled="flag == 3"
                          class="w100"
                          filterable
                          clearable
                          placeholder="请选择目标仓库">
                          <el-option v-for="item in wareshouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="24">
                      <el-form-item label="备注" prop="remark">
                        <el-input v-model.trim="formdata.remark" :disabled="flag == 3" type="textarea" placeholder="请填写备注" clearable class="w100" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="18">
                      <el-form-item label="附件" prop="file_list">
                        <UploadFile
                          id="logo2"
                          :version="2"
                          :is-allow="flag !=3"
                          :files="formdata.file_list"
                          :max-files="9999"
                          :disabled="flag == 3"
                          class="uploadClas"
                          @changeFileList="uploadFile"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row v-if="flag!=3 " class="mg_bom_10">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-row>
                      <el-col :span="14">
                        <el-button v-waves :disabled="multipleSelection.length == 0" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                        </el-button>
                      </el-col>
                      <el-col :span="10" class="text-right">
                        <el-button v-waves :disabled="!formdata.in_warehouse_no" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(1)">添加商品</el-button>
                        <el-button v-waves :disabled="!formdata.in_warehouse_no" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(2)">导入商品</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                </el-row>
                <AddGoods ref="addGoods" :filter_lists="filter_lists" :filter_query="filter_query" :wareshouse-list="wareshouseList" @getGoodsData="getGoodsData" />
                <el-table
                  v-loading="loading"
                  v-if="formdata.detail_list"
                  id="goodDetail"
                  ref="table1"
                  :key="999"
                  :data="formdata.detail_list"
                  :cell-class-name="cellClassName"
                  :summary-method="getSummary"
                  :header-cell-class-name="headerCellClass"
                  :class="flag==3?'tableStyle2':'tableStyle3'"
                  row-key="index"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  @header-click="handleBatchEdits"
                  @selection-change="handleSelectionChange">
                  <el-table-column v-if="flag != 3" type="selection" align="center" width="40"/>
                  <el-table-column :fixed="flag==3" label="  " align="center" width="40" type="index" prop="index"/>
                  <el-table-column label="商品编码" prop="wdt_spec_no" align="left" width="120"/>
                  <el-table-column label="商品名称" prop="goods_name" align="left" width="350"/>
                  <el-table-column label="箱规" prop="quantity" align="right" width="90">
                    <template slot-scope="scope">
                      <span>{{ scope.row.quantity?number_format(scope.row.quantity,0):scope.row.quantity }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="可申请数量" prop="stock_num" align="right" width="100">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.stock_num,0) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="申请数量" prop="apply_num" align="right" width="100">
                    <template slot="header" slot-scope="scope">
                      <el-popover v-model.trim="visible_apply_num" placement="top" width="300" trigger="manual">
                        <div>
                          <p class="bold fz-l">批量设置申请数量</p>
                          <el-form ref="handleBatchEdit" :model="handleBatchEdit" label-width="0px" class="rateData">
                            <el-form-item :rules="[{ required: true, message: '请填写申请数量', trigger: 'blur' }]" label="" prop="apply_num">
                              <el-input-number v-model.trim="handleBatchEdit.apply_num" :min="1" :controls="false" placeholder="输入申请数量" clearable style="width:100%" class="inputNum inputRate"/>
                            </el-form-item>
                          </el-form>
                          <div slot="footer" class="text-right">
                            <el-button @click="visible_apply_num = false">取消</el-button>
                            <el-button type="primary" @click="batchEditSave('handleBatchEdit','apply_num')">确定</el-button>
                          </div>
                        </div>
                        <div slot="reference">
                          <span v-if="flag" class="addcolor">*</span>
                          <span>申请数量</span><i v-if="flag != 3" class="el-icon-edit"></i>
                        </div>
                      </el-popover>
                    </template>
                    <template slot-scope="scope">
                      <span v-if="flag == 3">{{ number_format(scope.row.apply_num,0) }}</span>
                      <el-form-item v-else ref="apply_num" :prop="'detail_list.'+scope.$index + '.apply_num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                        <el-input-number :precision="0" :min="1" :max="scope.row.stock_num" v-model.trim="scope.row.apply_num" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="checkApplyNum(scope.row)"/>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column :show-overflow-tooltip="true" label="备注" prop="remark" align="left">
                    <template slot="header" slot-scope="scope">
                      <el-popover v-model.trim="visible_remark" placement="top" width="300" trigger="manual">
                        <div>
                          <p class="bold fz-l">批量修改备注</p>
                          <el-form ref="handleBatchEdit2" :model="handleBatchEdit2" label-width="0px" class="rateData">
                            <el-form-item :rules="[{ required: true, message: '请填写备注', trigger: 'blur' }]" label="" prop="remark">
                              <el-input v-model.trim="handleBatchEdit2.remark" placeholder="输入备注" clearable style="width:100%"/>
                            </el-form-item>
                          </el-form>
                          <div slot="footer" class="text-right">
                            <el-button @click="visible_remark = false">取消</el-button>
                            <el-button type="primary" @click="batchEditSave('handleBatchEdit2','remark')">确定</el-button>
                          </div>
                        </div>
                        <div slot="reference">
                          <span>备注 </span><i v-if="flag != 3" class="el-icon-edit"></i>
                        </div>
                      </el-popover>
                    </template>
                    <template slot-scope="scope">
                      <span v-if="flag==3">{{ scope.row.remark }}</span>
                      <el-input v-else v-model.trim="scope.row.remark" size="mini" @focus="focus($event)"/>
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :active_status="formdata.status"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :doc-model="docModel"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                parent-component-name="TransferApplyOrderDetail"
                @spBtnOprFunc="spBtnOprFunc">
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <UploadTemplate ref="uploadTemplate" template-code="transferApplyOrder_goods_import" @submitFile="submitFile"/>
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" class="errorMessageList">
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p>
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import '@/styles/purchaseSettlement/index.scss'
import Apis from '@/api/shareInventory'
import { GetUserListField } from '@/api/erpCommon'
import lowCodeApiList from '@/api/commonPage/commonList'
import lowCodeApis from '@/api/commonPage/commonForm'
import AddGoods from './components/AddGoods'
import { CheckUserPower, ViewLog, SendBack, GetBaseData } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, deepClone, changeType, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import UploadTemplate from '@/components/UploadTemplate'
import CommonTable from '@/components/CommonTable'
import { mapGetters } from 'vuex'

export default {
  name: 'TransferApplyOrderDetail',
  directives: { waves },
  components: { CommonTable, UploadFile, ApproveBtnGroup, DetailPreNextBtn, DetailMultiTabsContainer, AddGoods, UploadTemplate },
  data() {
    return {
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看 4 复制
      backPath: this.$route.query.backPath,
      detailId: this.$route.query.id,
      flagType: this.$route.query.flagType,
      type: this.$route.query.type || 3,
      formdata: {
        detail_list: []
      },
      modular_key: 'transfer_apply_order_jjflow',
      logData: {},
      loading: false,
      saveLoading: false,
      saveAndPushLoading: false,
      revokeLoading: false, // 撤销load
      pushLoading: false,
      approveData: {},
      baseInfo: {},
      baseInfoInt: {},
      approveActiveName: 'approveAndComment',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      approvePermissionData: {},
      filter_lists: [],
      filter_query: {},
      multipleSelection: [],
      dialogDetailVisible: false,
      failList: [],
      docModel: 'TransferApplyOrder',
      module: 'erp',
      btnPrev: false,
      btnNext: false,
      preNextData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      flowOperationData: {
        docModel: 'TransferApplyOrder',
        id: +this.$route.query.id
      }, // 审批回调数据
      fieldConf: {
        field_list: []
      },
      function_method: '',
      showMoreWarning: true,
      rules: {
        apply_no: [{ required: true, message: '请输入申请单号', trigger: 'change' }],
        in_warehouse_no: [{ required: true, message: '请选择源仓库', trigger: 'change' }],
        out_warehouse_no: [{ required: true, message: '请目标仓库', trigger: ['change', 'blur'] }]
      },
      wareshouseList: [],
      handleBatchEdit: {
        apply_num: undefined
      },
      handleBatchEdit2: {
        remark: undefined
      },
      visible_apply_num: false,
      visible_remark: false

    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters(['jjflowModalIsShow'])
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow
    }
  },
  watch: {
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
  },
  async created() {
    if (this.flag != 1) {
      await this.getDetail()
      // await this.getFieldList()
    } else {
      const formdata = {
        apply_no: '待生成',
        detail_list: [],
        status: '0'
      }
      this.$set(this, 'formdata', formdata)
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
    }
    if (this.flag == 3) this.GetPageTurningId(this.detailId, 0)
    this.getInfo()
  },
  methods: {
    number_format,
    changeType,
    parseTime,
    addClac,
    getInfo() {
      // 获取源仓库
      Apis.GetBigWarehouses().then(res => {
        if (res.data.res_status_code === '0') {
          this.wareshouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 状态
      GetBaseData({
        codetypes:
          'transferapplyOrderStatus'
      }).then(response => {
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
    getFieldList() {
      GetUserListField({ function_method: this.function_method }).then(response => {
        if (response.data.res_status_code === '0') {
          const fieldList = response.data.res_content.field_list
          const function_method = response.data.res_content.function_method
          this.$set(this.fieldConf, 'field_list', fieldList)
          this.$set(this.fieldConf, 'function_method', function_method)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getDetail() {
      const listQuery = {}
      listQuery.id = this.detailId
      this.$set(this, 'loading', true)
      await Apis.GetTransferApplyOrderDetails(listQuery).then((response) => {
        if (response.data.res_status_code === '0') {
          const formdata = response.data.res_content
          this.formatData(formdata)
          if (this.flag == 3) {
            this.checkUserPermission()
            this.logData = {
              listQuery: {
                key: formdata.id,
                table: 'zt_transfer_apply_order_tbl',
                serviceCode: this.module
              }
            }
          }
          if ((this.flag == 3 || this.flag == 2) && formdata.id) this.addViewLog(formdata.id) // 详情和编辑状态 记录查阅日志
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.$set(this, 'loading', false)
      })
    },
    // 初始化数据
    formatData(formdata) {
      const newFormdata = deepClone(formdata)
      if (!newFormdata.id) { newFormdata.id = null }
      if (!newFormdata.apply_no || this.flag == 4) newFormdata.apply_no = '待生成'
      if (+this.flag === 4) {
        newFormdata.id = 0
        newFormdata.status = '0'
      }
      this.$set(this, 'formdata', Object.assign({}, newFormdata))
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
      setTimeout(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate('id')
      }, 100)
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.GetPageTurningId(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }
      this.GetPageTurningId(this.detailId, 1)
    },
    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'approvePermissionData', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 翻页
    GetPageTurningId(Id, offset) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: +Id,
        offset,
        queryName: 'GetTransferApplyDetailsList'
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.GetPageTurningId({
        ...paramsData
      }).then((response) => {
        this.loading = false
        if (response.data.res_status_code === '0') {
          // 不为0时更新detailId和路由
          const res_content = response.data.res_content
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward
          if (offset !== 0) {
            this.detailId = res_content.info
            this.getDetail()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 添加查阅记录
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: this.docModel
      }).then(response => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 审批回调事件
    spCallBack() {
      this.isShowSpModal = true
      this.$refs['ApproveBtnGroup'].closeModal()
      this.closeCurrentPage()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 提交审批
    onSubmitCheck() {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: this.detailId
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.pushLoading = true
      lowCodeApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.pushLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      // const temp = null
      const { reason: remark } = spBtnFormData
      this.flowOperationData = Object.assign(this.flowOperationData, { remark })
      spType === '100' ? this.sendBack() : spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack() {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: this.flowOperationData.node_id,
        remark: this.flowOperationData.reason
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.spCallBack()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.commonApprove(
        { ...paramsData }
      ).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.spCallBack()
        } else if (+res.data.res_status_code === 50001) {
          this.$alert(res.data.res_message + '，确定后将自动驳回', '黑名单客户', {
            confirmButtonText: '确定',
            callback: action => {
              if (action && action === 'confirm') {
                this.rejectCheck()
              } else if (action && action === 'cancel') {
                this.spCallBack()
              }
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.commonReject({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.spCallBack()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 撤回
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: { ...this.flowOperationData }
            }
            lowCodeApis.commonReCall({
              ...params
            }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                this.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {})
        .catch(err => {
          console.log('撤回', err)
        })
    },

    // 编辑
    toEdit() {
      this.$router.push({
        name: 'editTransferApplyOrderDetail',
        query: {
          backPath: this.backPath,
          flag: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    // 复制
    getDetailforCopy() {
      this.$router.push({
        name: 'createTransferApplyOrderDetail',
        query: {
          backPath: this.backPath,
          flag: 4,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    // 作废/删除
    handleNullify() {
      lowCodeApis['SaveDocument'](this.getSaveParams(true)).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 5000
          })
        }
      })
    },
    // 删除明细行数据
    handleBatchDel() {
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.wdt_spec_no === item.wdt_spec_no) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'detail_list', list)
        })
    },
    handleAddSpecNo(type) {
      if (!this.formdata.in_warehouse_no) {
        return this.$message({
          type: 'error',
          message: '请选择源仓库'
        })
      }
      this.filter_query = {
        warehouse_no: this.formdata.in_warehouse_no
      }
      const detailList = deepClone(this.formdata.detail_list)
      this.filter_lists = detailList && detailList.map(item => item.wdt_spec_no) // 明细表商品编码list
      if (type == 1) {
        this.$refs.addGoods && this.$refs.addGoods.handleOpen()
      } else {
        this.$refs.uploadTemplate.handleOpen()
      }
    },
    getGoodsData(citeList) {
      const detail_list = []
      if (citeList && citeList.length > 0) {
        citeList.forEach(element => {
          detail_list.push(element)
        })
        this.formdata.detail_list = [...this.formdata.detail_list, ...detail_list]
      }
    },
    // 导入商品
    submitFile(path) {
      Apis.ImportGoodsTransferApplyList({
        file_path: path,
        filter_list: this.filter_lists,
        warehouse_no: this.formdata.in_warehouse_no
      }).then(response => {
        const { res_content } = response.data
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.getGoodsData(res_content)
          this.$refs.uploadTemplate.handleClose()
        } else if (response.data.res_status_code === '99999') {
          if (res_content) {
            if (Object.prototype.toString.call(res_content) === '[object Array]') {
              this.failList = res_content
              if (this.failList.length > 0) {
                this.dialogDetailVisible = true
              }
            } else {
              this.$message({
                type: 'error',
                message: res_content,
                duration: 0,
                showClose: true
              })
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      }).catch(res => {
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    handleBatchEdits(column) {
      if (this.flag != 3 && this.formdata.detail_list.length > 0) {
        this.$nextTick(() => {
          this['visible_' + column.property] = !this['visible_' + column.property]
          this.$refs['handleBatchEdit'] && this.$refs['handleBatchEdit'].resetFields()
          this.$refs['handleBatchEdit2'] && this.$refs['handleBatchEdit2'].resetFields()
        })
      }
    },
    batchEditSave(formName, val) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.formdata.detail_list.forEach(el => {
            this.$set(el, [val], this[formName][val])
          })
          // 批量修改申请数量，申请数量不可大于可申请数量
          if (val === 'apply_num') {
            this.formdata.detail_list.forEach(row => this.checkApplyNum(row))
          }
          this['visible_' + val ] = false
        }
      })
    },
    // 可申请数量不可小于申请数量
    checkApplyNum(row) {
      if (row.apply_num > row.stock_num) {
        this.$set(row, 'apply_num', null)
        return this.$message.warning('申请数量不可大于可申请数量')
      }
    },
    // 推送旺店通
    async handlePushWdt() {
      await Apis.BatchPush({ TransferApplyNos: [this.formdata.apply_no] }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    cellClick({ row, column, cell, event }) {},
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if ((this.flag != 3) && (
        column.property === 'apply_num' ||
        column.property === 'remark')) { return 'inputCell' }
    },
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (this.flag != 3 && (
        column.property === 'apply_num' ||
        column.property === 'remark'
      )) {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['apply_num'] = data.map(item => Number(item['apply_num']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'apply_num':
            sums[index] = this.sum(values['apply_num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          default:
            break
        }
      })
      return sums
    },
    // 处理低代码保存参数
    getSaveParams(isNeedCancellation, type) {
      const formdata = deepClone(this.formdata)
      delete formdata.detail_list
      // 删除和作废，isNeedCancellation传true
      const detail_list = [...this.formdata.detail_list]
      if (isNeedCancellation) {
        formdata.isNeedCancellation = isNeedCancellation
      }
      if (type) {
        formdata.IsSaveAndSubmitApprove = type != 1
      }
      // 复制时，明细id都传0
      if (this.flag == 4) {
        detail_list.forEach((item) => { item.id = 0 })
      }
      const formData = {
        docModel: this.docModel,
        'formData': JSON.stringify({ ...formdata,
          ...{ detail_list: detail_list }})
      }
      const params = {
        module: this.module,
        params: { ...formData }
      }
      return params
    },
    saveTransferApplyForOrder(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          if (this.formdata.detail_list.length < 1) {
            return this.$message({
              type: 'error',
              message: '请至少选择一条明细数据'
            })
          }
          this[`${type === 1 ? 'saveLoading' : 'saveAndPushLoading'}`] = true
          lowCodeApis[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](this.getSaveParams(false, type)).then(res => {
            this[`${type === 1 ? 'saveLoading' : 'saveAndPushLoading'}`] = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.closeCurrentPage()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 5000
              })
            }
          })
        }
      })
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    }
  }
}
</script>
