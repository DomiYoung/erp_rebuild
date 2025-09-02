<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/erp/commonList/supplyChain/ErpAssemblyTemplate"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formTopLeftBtnItemSlots">
        <el-button
          v-if="flagType === 3 && !formdata.is_associated"
          size="mini"
          icon="el-icon-edit"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="toEdit"
        >去编辑</el-button>
      </template>
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="formdata.status === 20"
          icon="el-icon-delete"
          @click.native="handleCancel()"
        >作废</el-dropdown-item>
      </template>
      <!-- 表单插槽：模板信息 -->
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
            <el-col :span="8">
              <el-form-item label="模板编号" prop="template_no">
                <el-input
                  v-model.trim="formdata.template_no"
                  disabled
                  clearable
                  placeholder="模板编号"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="模板状态" prop="status">
                <el-select
                  v-model="formdata.status"
                  filterable
                  disabled
                  clearable
                  placeholder="草稿"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in baseInfo.ErpAssemblyTemplateStatus"
                    :key="+item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="商品名称" prop="goods_no" :rules="rules.goods_no">
                <!-- 远程下拉 -->
                <el-select
                  v-model="formdata.goods_no"
                  :remote-method="
                    (query) => {
                      remoteMethod(query);
                    }
                  "
                  clearable
                  placeholder="请选择"
                  remote
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  @change="changeBrand"
                >
                  <el-option
                    v-for="item in goodsList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item label="模板说明" prop="description">
                <el-input
                  v-model.trim="formdata.description"
                  type="textarea"
                  placeholder="请填写，不超过200个字符"
                  :autosize="{ minRows: 2, maxRows: 4}"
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
                  id="logo2"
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
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-row v-if="flagType !== 3" class="mg_bom_10">
          <el-col :span="14">
            <el-button
              v-waves
              :disabled="!multipleSelection.length"
              class="filter-item"
              round
              type="default"
              icon="el-icon-close"
              @click="handleRemove"
            >删除
              <span
                v-if="multipleSelection.length"
              >( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments()"
            >添加</el-button>
          </el-col>
        </el-row>
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          :rules="rules"
          label-width="0px"
        >
          <CommonTable
            ref="table"
            :height="400"
            :list="formdata.detail_list"
            :total="0"
            :is-show-index="true"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            field-conf-method="GetErpAssemblyTemplateDetail"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 数量 -->
            <template slot="num" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.num }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.num'"
                :rules="rules.num"
              >
                <el-input-number
                  v-model="scope.row.num"
                  v-trim
                  :controls="false"
                  :precision="0"
                  placeholder="请输入"
                  class="text-right w100"
                  size="mini"
                  :min="1"
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <!-- 商品选择弹框 -->
    <AddProductSelectPop ref="AddProductSelectPop" :file-type="3" @getGoodsData="getGoodsDataHandle" />
  </div>
</template>
<script>
import { amountFormat, deepClone } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import UploadFile from '@/components/UploadFile'
import { NullifyTemplate, GetProducts } from '@/api/supplyChain'
// 选择弹框
import AddProductSelectPop from '@/views/supplyChain/components/AddProductSelectPop.vue'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    AddProductSelectPop,
    UploadFile
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        detail_list: [],
        delete_ids: '',
        template_no: '',
        status: 1,
        description: '',
        goods_no: '',
        goods_name: '',
        wdt_spec_no: '',
        file_list: []
      },
      brandObj: {},
      baseInfo: {
        ErpAssemblyTemplateStatus: []
      },
      // 多选数据
      multipleSelection: [],
      module: 'erp',
      docModel: 'ErpAssemblyTemplate',
      flagType: +this.$route.query.type,
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      goodsList: [], // 商品列表
      rules: {
        goods_no: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
        num: [{ required: true, message: '请输入数量', trigger: 'blur' }]
      },
      templateCode: 'ErpAssemblyTemplateDetail'
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    amountFormat,
    deepClone,

    toEdit() {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '2',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList() {
      // 获取品牌数据
      const params = {
        module: this.module,
        docModel: this.docModel,
        queryName: 'GetErpAssemblyTemplateDetail',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        this.$set(this.formdata, 'detail_list', res)
      }
    },

    /**
     * @description: 提醒框切换导致的明细表删除，需要记录ids
     * @param {type}
     * @return {type}
     */
    deleteldHandle() {
      const status = this.formdata.detail_list.every((v) => v.id === 0)
      if (!status && this.flagType === 2) {
        this.deleteIds = []
        this.formdata.detail_list.forEach((element) => {
          if (element.id !== 0) {
            this.deleteIds.push(element.id)
          }
        })
        this.slotDelIds = this.deleteIds.join(',')
      }
    },

    /**
     * @description: 上传文件处理
     * @param {type}
     * @return {type}
     */
    uploadFile(fileList) {
      this.formdata.file_list = fileList
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 获取下拉数据元
      this.baseInfo = await this.fetchBaseInfo('ErpAssemblyTemplateStatus')
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 引用货品选择确认弹框
     * @param {*} query
     * @return {*}
     */
    getGoodsDataHandle(data) {
      // 处理选择的数据
      // 新增id=0
      data.forEach((item) => {
        item.id = 0
      })
      const list = [...this.formdata.detail_list, ...data]
      this.$set(this.formdata, 'detail_list', list)
    },

    // 商品远程查询
    async remoteMethod(query) {
      if (query !== '') {
        this.goodsList = []
        const params = {
          goods_name_or_no: query,
          status: 40,
          sku_goods_type_not_in: '5,7,8,10'
        }
        GetProducts(params).then(res => {
          if (res.data.res_status_code === '0') {
            const { data_list } = res.data.res_content
            this.goodsList = data_list.map((item) => {
              return {
                strKey: `【${item.goods_no}】${item.goods_name}`,
                strValue: `${item.goods_no}-${item.goods_name}-${item.wdt_spec_no}`
              }
            })
          }
        })
      } else {
        this.goodsList = []
      }
    },

    changeBrand(value) {
      // 如果品牌有值，查询商品
      if (value) {
        const list = value.split('-')
        // 设置商品编号、名称和规格
        this.brandObj.goods_no = list[0] || ''
        this.brandObj.goods_name = list[1] || ''
        this.brandObj.wdt_spec_no = list[2] || ''
      } else {
        this.formdata.goods_no = ''
        this.formdata.goods_name = ''
        this.formdata.wdt_spec_no = ''
      }
    },

    /**
     * @description: 附件处理
     * @param {type}
     * @return {type}
     */
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        // 商品名词
        const { goods_no, goods_name, wdt_spec_no } = this.formdata
        this.brandObj.goods_no = goods_no || ''
        this.brandObj.goods_name = goods_name || ''
        this.brandObj.wdt_spec_no = wdt_spec_no || ''
        const code = `${goods_no}-${goods_name}-${wdt_spec_no}`
        this.goodsList = [
          {
            strKey: `【${goods_no}】${goods_name}`,
            strValue: code
          }
        ]
        this.$set(this.formdata, 'goods_no', code)
        // 明细获取
        this.getList()
      }
    },

    /**
     * @description:  打开引用商品弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments() {
      const list = []
      // 过滤已经选择的数据
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.wdt_spec_no)
        })
      }
      const ids = list.join(',')
      this.$refs.AddProductSelectPop.handleOpen({ ids, type: 3 })
    },

    /**
     * @description: 页面假删除
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    // 作废
    handleCancel() {
      // 二次确认
      this.$confirm('确认作废?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          NullifyTemplate({ id: this.$route.query.id }).then((res) => {
            if (res.data.res_status_code === '0') {
              this.$message.success(res.data.res_message)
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
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs.formSlots.validate((valid) => {
          if (valid) {
            // 处理附件
            const obj = deepClone(this.formdata)
            // 处理商品编号
            if (this.brandObj) {
              obj.goods_no = this.brandObj.goods_no || ''
              obj.goods_name = this.brandObj.goods_name || ''
              obj.wdt_spec_no = this.brandObj.wdt_spec_no || ''
            }
            const testFormDataCp = Object.assign({}, obj)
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
              return this.$message.error('请选择商品')
            }
            // 如果数据大于200条，需要提示
            if (this.formdata.detail_list.length > 200) {
              return this.$message.error('商品数量不能超过200条')
            }

            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0
              })
            }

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

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 1)
        data.formValue = this.formdata
      }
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
