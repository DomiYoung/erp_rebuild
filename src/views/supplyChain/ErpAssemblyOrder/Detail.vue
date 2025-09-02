<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/erp/commonList/supplyChain/ErpAssemblyOrder"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formTopCenterBtnSlots">
        <el-dropdown trigger="click" style="" placement="bottom-start">
          <span class="el-dropdown-link">
            操作
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item
              v-if="formdata.status === 0"
              icon="el-icon-delete"
              @click.native="handleDelet"
            >删除</el-dropdown-item>
            <el-dropdown-item
              v-if="+formdata.status === 20 && formdata.assembly_status === 0"
              icon="el-icon-close"
              @click.native="handleClose"
            >关闭</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </template>
      <!-- 表单插槽：组装订单信息 -->
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form"
        >
          <el-row :gutter="10">
            <el-row :gutter="10">
              <el-col :span="8">
                <el-form-item label="组装单号" prop="order_no">
                  <el-input v-model.trim="formdata.order_no" disabled clearable placeholder="待生成" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="单据类型" prop="order_type" :rules="rules.order_type">
                  <el-select
                    v-model="formdata.order_type"
                    v-trim
                    :disabled="+flagType == 3"
                    clearable
                    filterable
                    placeholder="请选择"
                    class="w100"
                  >
                    <el-option
                      v-for="item in orderTypeList"
                      :key="item.type_code"
                      :label="item.type_name"
                      :value="item.type_code"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="单据状态" prop="status">
                  <el-select
                    v-model="formdata.status"
                    filterable
                    disabled
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item"
                  >
                    <el-option
                      v-for="item in baseInfo.CommonApprovalStatus2"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="16">
                <el-form-item label="组装商品" prop="goods_no" :rules="rules.goods_no">
                  <AssemblyOrderChooseModule
                    ref="AssemblyOrderChooseModule"
                    :nc-id.sync="formdata.goods_no"
                    :nc-name.sync="formdata.goods_name"
                    @select="selectSpuHandle"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="入库仓库" prop="warehouse_no">
                  <el-select
                    v-model="formdata.warehouse_no"
                    v-trim
                    :disabled="+flagType == 3"
                    clearable
                    filterable
                    placeholder="请选择"
                    class="w100"
                    @change="whetherToCall"
                  >
                    <el-option
                      v-for="item in wmsWarehousesList"
                      :key="item.warehouse_no"
                      :label="item.warehouse_name"
                      :value="item.warehouse_no"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="组装日期" prop="assembly_date" :rules="rules.assembly_date">
                  <el-date-picker
                    v-model="formdata.assembly_date"
                    type="date"
                    clearable
                    placeholder="请选择"
                    value-format="yyyy-MM-dd"
                    format="yyyy-MM-dd"
                    style="width: 100%"
                    class="filter-item"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="组装入库量" prop="num" :rules="rules.num">
                  <el-input
                    v-model="formdata.num"
                    oninput="value=value.replace(/^0|[^0-9]/g,'')"
                    placeholder="请输入"
                    style="width: 100%"
                    @blur="handleQuantityChange(formdata.num)"
                  >
                    <template slot="append">PCS</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="组装模板" prop="template_no">
                  <el-select
                    v-model="formdata.template_no"
                    filterable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item"
                    @change="handleTemplateChange"
                  >
                    <el-option
                      v-for="item in templateData"
                      :key="item.template_no"
                      :label="item.template_no"
                      :value="item.template_no"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="10">
              <el-col :span="12">
                <el-form-item label="组装说明" prop="description">
                  <el-input
                    v-model.trim="formdata.description"
                    type="textarea"
                    placeholder="请填写，不超过200个字符"
                    :autosize="{ minRows: 2, maxRows: 4 }"
                    maxlength="200"
                    clearable
                    show-word-limit
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="18">
                <el-form-item label="附件" prop="file_list">
                  <UploadFile
                    id="attachments"
                    :is-allow="flagType !== 3"
                    :version="2"
                    :files.sync="formdata.file_list"
                    :max-files="5"
                    :disabled="flagType == 3"
                    class="uploadClas"
                    @changeFileList="uploadFile"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-row v-if="flagType !== 3" class="mg_bom_10">
          <el-col v-if="!formdata.template_no" :span="14">
            <el-button
              v-waves
              :disabled="!multipleSelection.length"
              class="filter-item"
              round
              type="default"
              icon="el-icon-close"
              @click="handleRemove"
            >删除
              <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments()"
            >添加</el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-upload2"
              @click="importData()"
            >导入</el-button>
          </el-col>
        </el-row>
        <el-form ref="tableSlots" :model="formdata" :show-message="false" :rules="rules" label-width="0px">
          <CommonTable
            ref="table"
            :height="400"
            :list="formdata.detail_list"
            :total="0"
            :is-show-index="false"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            field-conf-method="EditErpAssemblyOrderDetail"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 数量 -->
            <template slot="num" slot-scope="scope">
              <span v-if="flagType === 3 || formdata.template_no">{{ scope.row.num }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.num'"
                :rules="formdata.template_no ? [] : rules.num1"
              >
                <el-input-number
                  v-model="scope.row.num"
                  v-trim
                  :controls="false"
                  placeholder="请输入"
                  class="text-right w100"
                  size="mini"
                  :min="1"
                />
              </el-form-item>
            </template>
            <!-- 行备注 -->
            <template slot="remark" slot-scope="scope">
              <el-form-item v-if="flagType !== 3" :prop="'detail_list.' + scope.index + '.remark'">
                <el-input
                  v-model="scope.row.remark"
                  v-trim
                  class="text-right w100"
                  size="mini"
                  type="textarea"
                  maxlength="200"
                  placeholder="请输入"
                  clearable
                  autosize
                />
              </el-form-item>
              <span v-else>{{ scope.row.remark }}</span>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <!-- !-- 商品选择弹框 -->
    <AddProductSelectPop ref="AddProductSelectPop" :file-type="1" @getGoodsData="getGoodsDataHandle" />
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :template-code="templateCode" @submitFile="submitFile" />
    <!-- 关闭确认弹框 -->
    <CloseConfirmDialog ref="closeConfirmDialog" @confirm="handleCloseConfirm" />
  </div>
</template>
<script>
import { amountFormat, deepClone, getNameByValue } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import UploadFile from '@/components/UploadFile'
import AddProductSelectPop from '@/views/supplyChain/components/AddProductSelectPop.vue'
import UploadTemplate from '@/components/UploadTemplate'
import AssemblyOrderChooseModule from '@/views/supplyChain/components/AssemblyOrderChooseModule'
import CloseConfirmDialog from '@/views/supplyChain/components/CloseConfirmDialog'
import { GetStockIoWarehouse, GetDocTypeList, ImportErpAssemblyOrderDetail, CloseAssemblyOrder } from '@/api/supplyChain'
import CommonApis from '@/api/commonPage/common.js'

export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    UploadFile,
    AddProductSelectPop,
    UploadTemplate,
    AssemblyOrderChooseModule,
    CloseConfirmDialog
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        'status': 0,
        'order_no': '',
        'order_type': null,
        'goods_no': null,
        'warehouse_no': null,
        'assembly_date': new Date().toISOString().split('T')[0],
        'num': null,
        'description': '',
        'template_no': null,
        'wdt_spec_no': '',
        'goods_name': '',
        warehouse_name: '',
        'file_list': [],
        detail_list: []
      },
      templateData: [],
      module: 'erp',
      docModel: 'ErpAssemblyOrder',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      rules: {
        goods_no: [{ required: true, message: '请选择组装商品', trigger: 'change' }],
        order_type: [{ required: true, message: '请选择单据类型', trigger: 'change' }],
        warehouse_no: [{ required: true, message: '请选择入库仓库', trigger: 'change' }],
        assembly_date: [{ required: true, message: '请选择组装日期', trigger: 'change' }],
        num: [{ required: true, message: '请输入组装入库量', trigger: 'blur' }],
        out_qty: [{ required: true, message: '请输入组装出库量', trigger: 'blur' }],
        num1: [{ required: true, message: '', trigger: 'blur' }]
      },
      wmsWarehousesList: [],
      orderTypeList: [],
      multipleSelection: [],
      templateCode: 'ErpAssemblyOrderDetail',
      goodsObj: {
        goods_name: '',
        goods_no: '',
        wdt_spec_no: ''
      }
    }
  },
  created() {
    this.getInfo()
    // 判断地址栏中是否存在goodsObj
    if (this.$route.query.goodsObj) {
      try {
        this.goodsObj = JSON.parse(this.$route.query.goodsObj)
        this.formdata.goods_no = this.goodsObj.goods_no
        this.formdata.goods_name = `【${this.goodsObj.wdt_spec_no}】${this.goodsObj.goods_name}`
        this.formdata.wdt_spec_no = this.goodsObj.wdt_spec_no
        this.formdata.template_no = this.goodsObj.template_no || null
        // 获取模板数据
        this.getTemplateData(this.formdata.goods_no, 'detail')
      } catch (error) {
        console.error('解析goodsObj失败', error)
      }
    }
  },
  methods: {
    amountFormat,
    deepClone,
    getNameByValue,

    /**
     * @description: 引用货品选择确认弹框
     * @param {*} query
     * @return {*}
     */
    getGoodsDataHandle(data) {
      // 获取当前仓库name
      this.formdata.warehouse_name = getNameByValue(this.wmsWarehousesList, this.formdata.warehouse_no, 'warehouse_no', 'warehouse_name')
      // 处理选择的数据
      // 新增id=0
      data.forEach((item, index) => {
        item.id = 0
        item.line_no = index + 1
        item.warehouse_name = this.formdata.warehouse_name
        item.warehouse_no = this.formdata.warehouse_no
        item.old_num = item.num // 保存初始数量
      })
      const list = [...this.formdata.detail_list, ...data]

      this.$set(this.formdata, 'detail_list', list)
      // 更新明细行的数量
      this.updateDetailQuantity(this.formdata.num)
    },

    selectSpuHandle(row) {
      this.formdata.goods_no = row.goods_no
      this.formdata.goods_name = `【${row.wdt_spec_no}】${row.goods_name}`
      this.formdata.wdt_spec_no = row.wdt_spec_no
      // 获取模板数据
      this.getTemplateData(row.goods_no)
    },

    /**
     * @description: 获取模板数据
     */
    async getTemplateData(goods_no, type) {
      const PageInfo = {
        page_size: 500,
        page_no: 1
      }
      const params = {
        module: 'erp',
        docModel: 'ErpAssemblyTemplate',
        queryName: 'GetErpAssemblyTemplateList',
        Query: {
          wdt_spec_no: goods_no,
          status: '1' // 1:启用
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list } = res
        this.templateData = data_list
        if (type === 'detail') return
        if (this.templateData.length > 0) {
          this.formdata.template_no = this.templateData[0].template_no
          // 存在仓库和组装模板后才调用
          this.whetherToCall()
        } else {
          // 获取删除数据，拿到detail_list中的id !== 0 的数据中的id
          this.handleDetailChange()
          // 清除掉模板信息和明细信息
          this.$set(this.formdata, 'template_no', null)
          this.$set(this.formdata, 'detail_list', [])
        }
      }
    },

    // 处理明细变更后，删除deleteIds的变更
    handleDetailChange() {
      // 获取删除数据，拿到detail_list中的id !== 0 的数据中的id
      const ids = this.formdata.detail_list
        .filter(item => item.id !== 0)
        .map(item => item.id)
      const list = ids.filter(id => !this.deleteIds.includes(id))
      // 如果ids中有数据，且不在deleteIds中，则添加到deleteIds中
      this.$set(this, 'deleteIds', [...this.deleteIds, ...list])
      this.$set(this, 'slotDelIds', this.deleteIds.join(','))
    },

    // 存在仓库和组装模板后才调用
    whetherToCall() {
      const { warehouse_no, template_no } = this.formdata
      if (warehouse_no && template_no) {
        this.handleTemplateChange(this.formdata.template_no)
      }
    },

    // 行明细内容默认基于模板自动生成
    async handleTemplateChange(value) {
      if (value && this.formdata.warehouse_no) {
        const params = {
          module: this.module,
          docModel: 'ErpAssemblyTemplate',
          queryName: 'GetAssemblyDetailByTemplate',
          query: {
            warehouse_no: this.formdata.warehouse_no,
            template_no: value
          },
          page_no: 1,
          page_size: 999
        }
        const res = await this.GetPageList(params)
        if (res) {
          // 处理明细行的数量
          this.handleDetailChange()
          this.formdata.detail_list = []
          await this.getGoodsDataHandle(res)
        }
      }
    },

    /**
     * @description: 处理数量变更
     */
    handleQuantityChange(value) {
      if (value && this.formdata.detail_list.length > 0) {
        // 更新明细行的数量
        this.updateDetailQuantity(value)
      }
    },

    /**
     * @description: 更新明细行数量
     */
    updateDetailQuantity(qty) {
      // 当组装商品已设置模板时，自动基于模板用量带出，不可编辑。否则可自定义填写，数字框。
      if (this.formdata.template_no) {
        this.formdata.detail_list.forEach(item => {
          item.num = item.old_num * qty
        })
      }
    },

    /**
     * @description: 列表
     */
    async getList() {
      this.listLoading = true
      try {
        // 获取详情数据
        const params = {
          module: this.module,
          docModel: this.docModel,
          queryName: 'GetErpAssemblyOrderDetail',
          query: {
            id: this.$route.query.id
          },
          page_no: 1,
          page_size: 999
        }
        const res = await this.GetPageList(params)
        if (res) {
          // 处理明细行的数量
          res.forEach(item => {
            this.$set(item, 'old_num', item.num) // 保存初始数量
          })
          this.$set(this.formdata, 'detail_list', res)
        }
      } catch (error) {
        console.error('获取列表失败', error)
      } finally {
        this.listLoading = false
      }
    },

    /**
     * @description: 上传文件处理
     */
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.formSlots.validateField('file_list')
    },

    /**
     * @description: 基础数据源下拉数据
     */
    async getInfo() {
      // 获取下拉数据
      this.baseInfo = await this.fetchBaseInfo('unit,CommonApprovalStatus2')
      // 获取wms仓库
      await GetStockIoWarehouse().then(response => {
        if (+response.data.res_status_code === 0) {
          this.wmsWarehousesList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetDocTypeList({ businessType: '商品组装单', isUserCreated: 1 }).then(res => {
        this.orderTypeList = res.data.res_content
      })
    },
    /**
     * @description: 附件处理
     */
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },

    /**
     * @description: 详情接口数据
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        // 处理下拉数据

        // 获取模板数据
        this.getTemplateData(this.formdata.goods_no, 'detail')
        // 明细获取
        this.getList()
      }
    },

    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs.formSlots.validate((valid) => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            // 如果没有数据，需要提示
            if (this.formdata.detail_list.length === 0) {
              return this.$message.error('请选择组装商品')
            }

            // line_no
            this.formdata.detail_list.forEach((item, index) => {
              this.$set(item, 'line_no', index + 1)
            })

            const testTableDataCp = Object.assign(
              [],
              this.formdata['detail_list']
            )
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '明细校验不通过'
            })
          }
        })
      })
    },

    // 删除事件
    handleDelet() {
      const params = {
        module: this.module,
        params: {
          id: this.$route.query.id,
          docModel: this.docModel
        }
      }
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CommonApis.DeleteDocumentById({
              ...params
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                const formInstance = this.$refs['commonPage']
                formInstance.closeCurrentPage()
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
      }).catch(() => { })
    },

    /**
     * @description: 详情页面初始化
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    },

    /**
     * @description: 处理表格选择数据
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 处理表格删除
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteIds.push(element.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.formdata, 'detail_list', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 处理表格添加
     */
    referenceDocuments() {
      // 必须选择仓库
      if (!this.formdata.warehouse_no) {
        return this.$message.error('请选择入库仓库')
      }
      // 必须选择商品
      if (!this.formdata.goods_no) {
        return this.$message.error('请选择组装商品')
      }
      const list = []
      // 过滤已经选择的数据
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.stock_id)
        })
      }
      const ids = list.join(',')
      this.$refs.AddProductSelectPop.handleOpen({ ids, warehouse_no: this.formdata.warehouse_no, type: 1 })
    },

    /**
     * @description: 处理表格导入
     */
    importData() {
      // 必须选择仓库
      if (!this.formdata.warehouse_no) {
        return this.$message.error('请选择入库仓库')
      }
      // 必须选择商品
      if (!this.formdata.goods_no) {
        return this.$message.error('请选择组装商品')
      }
      // 提示会清空数据
      const length = this.formdata.detail_list.length
      length > 0 ? (this.$confirm('导入数据会清空当前数据，是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.$refs.uploadTemplate.handleOpen()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })) : this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 处理导入文件
     * @param {string} file_path - 导入文件路径
     * @returns {Promise<void>}
     */
    async submitFile(file_path) {
      try {
        const response = await ImportErpAssemblyOrderDetail({
          file_url: file_path,
          warehouse_no: this.formdata.warehouse_no
        })

        const { res_status_code, res_content, res_message, successItems } = response.data

        // 处理错误情况
        if (!res_content) {
          this.$message.error(res_message)
          return
        }

        if (res_status_code === '0') {
          await this.handleImportSuccess(res_content)
        } else if (res_status_code === '99999') {
          await this.handleImportSuccess(successItems)
          this.handleImportError(res_content)
        } else {
          this.handleImportError(res_content)
        }
      } catch (error) {
        console.error('Import failed:', error)
        this.$message.error('导入失败，请重试')
      } finally {
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      }
    },

    /**
     * @description: 处理导入成功
     * @param {Array} importedData - 导入的数据
     */
    async handleImportSuccess(importedData) {
      this.handleDetailChange()
      this.formdata.detail_list = []
      await this.getGoodsDataHandle(importedData)

      // 关闭上传弹窗并显示成功提示
      this.$refs.uploadTemplate.handleClose()
      this.$message.success('导入成功')
    },

    /**
     * @description: 处理导入错误
     * @param {Array} errorData - 错误数据
     */
    handleImportError(errorData) {
      const errorMessage = '<span>' + errorData.map(item => {
        const rows = item.row_list.map(row => `第${row}行`).join('、')
        return `${rows}，${item.type_name}`
      }).join('<br/>') + '</span>'
      this.$message.error({
        dangerouslyUseHTMLString: true,
        message: errorMessage
      })
    },

    // 关闭
    handleClose() {
      this.$refs.closeConfirmDialog.handleOpen()
    },

    // 关闭确认
    handleCloseConfirm(reason) {
      CloseAssemblyOrder({
        Id: this.$route.query.id,
        CloseReason: reason
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '作废成功'
          })
          // 刷新页面
          const formInstance = this.$refs['commonPage']
          formInstance.handleOpenDetail({ id: this.formdata.id })
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>
.mg_bom_10 {
  margin-bottom: 10px;
}

.w100 {
  width: 100%;
}

.text-right {
  text-align: right;
}
</style>
