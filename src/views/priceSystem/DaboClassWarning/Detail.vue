<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/sales/commonList/priceSystem/DaboClassWarning"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom
          ref="formItemCom"
          action-type="DaboClassWarning"
          :form-data="transferObject"
          @changeTime="changeTimeHandle"
        />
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
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="importData()"
            >导入</el-button>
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
            field-conf-method="GetLiveWarningAddEdit"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 主播UID -->
            <template slot="streamer_uid" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.streamer_uid
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.streamer_uid'"
                :rules="rules.streamer_uid"
              >
                <el-input
                  v-model="scope.row.streamer_uid"
                  v-trim
                  placeholder="请输入"
                  clearable
                  class="text-right w100"
                  size="mini"
                />
              </el-form-item>
            </template>
            <template slot="brand_name" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.brand_name
              }}</span>
              <!-- 品牌对应下拉 -->
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.brand_code'"
                :rules="rules.brand_code"
              >
                <el-select
                  v-model="scope.row.brand_code"
                  placeholder="请选择"
                  clearable
                  filterable
                >
                  <el-option
                    v-for="item in brandList"
                    :key="item.brand_code"
                    :label="item.brand_name"
                    :value="item.brand_code"
                  />
                </el-select>
              </el-form-item>
            </template>
            <template slot="property_name" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.property_name
              }}</span>
              <!-- 商品类别：级联下拉 -->
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.property_list_ids'"
                :rules="rules.property_list_ids"
              >
                <el-cascader
                  v-model="scope.row.property_list_ids"
                  :options="goodsTypeOptions"
                  placeholder="请选择"
                  class="w100"
                  clearable
                  filterable
                  :props="{ value: 'id', label: 'property_value', children: 'children' }"
                />
              </el-form-item>
            </template>
            <!-- 生效时间 -->
            <template slot="effect_time" slot-scope="scope">
              <span v-if="flagType === 3">{{
                parseTime(scope.row.effect_time,'{y}-{m}-{d}')
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.effect_time'"
                :rules="rules.effect_time"
              >
                <el-date-picker
                  v-model="scope.row.effect_time"
                  type="date"
                  placeholder="请选择"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  :picker-options="pickerOptionsStart"
                  size="mini"
                />
              </el-form-item>
            </template>
            <!-- 失效时间 -->
            <template slot="lose_effect_time" slot-scope="scope">
              <span v-if="flagType === 3">{{
                parseTime(scope.row.lose_effect_time,'{y}-{m}-{d}')
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.lose_effect_time'"
                :rules="rules.lose_effect_time"
              >
                <el-date-picker
                  v-model="scope.row.lose_effect_time"
                  :picker-options="pickerOptionsStart"
                  type="date"
                  placeholder="请选择"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  size="mini"
                />
              </el-form-item>
            </template>
            <!-- 备注 -->
            <template slot="remark" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.remark
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.remark'"
                :rules="rules.remark"
              >
                <el-input
                  v-model="scope.row.remark"
                  v-trim
                  class="text-right w100"
                  size="mini"
                  type="textarea"
                  maxlength="200"
                  :rows="2"
                  clearable
                  autosize
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <MultipleSelectPop
      ref="MultipleSelectPop"
      :dialog-title="'选择红人平台'"
      :search-fields="searchFields"
      :api-config="apiConfig"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery"
      @select="selectHandle"
    />
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
  </div>
</template>
<script>
import { amountFormat, deepClone, parseTime } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { ImportDaboClassWarning, GetDaboClassVerifyData } from '@/api/priceSystem'
import {
  GetCategoryListByCondition
} from '@/api/product'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
import FormItemCom from '@/views/priceSystem/components/FormItemCom.vue'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    FormItemCom,
    MultipleSelectPop,
    UploadTemplate
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        'detail_list': [],
        'status': '',
        'delete_ids': ''
      },
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'DaboClassWarning',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        recommended_retail_price: [{ required: true, message: '请输入金额', trigger: 'blur' }]
      },
      searchFields: [
        { prop: 'platform_code', label: '平台', type: 'select', remote: false, disabled: false, codeType: 'cele_plateform_code' },
        { prop: 'streamer_uid', label: '主播UID', type: 'input', remote: false, disabled: false },
        { prop: 'platform_id', label: '红人平台ID', type: 'input', remote: false, disabled: false },
        { prop: 'nick', label: '红人平台昵称', type: 'input', remote: false, disabled: false },
        { prop: 'update_user_name', label: '更新人', type: 'input', remote: false, disabled: false }

      ],
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      apiConfig: {
        module: 'sales',
        docModel: 'DaboClassWarning',
        queryName: 'GetLiveWarningChooseCelebrity'
      },
      baseDataTypes: 'cele_plateform_code',
      initialQuery: {},
      templateCode: 'DaboClassWarning',
      transferObject: {},
      brandList: [],
      goodsTypeOptions: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,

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
        module: 'sales',
        docModel: 'DaboClassWarning',
        queryName: 'GetLiveWarningAddEdit',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        // 复制的时候，初始化行状态
        if (this.flagType === 4) {
          res.forEach((item) => {
            item.status_name = ''
          })
        }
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
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.formSlots.validateField('file_list')
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 获取品牌数据
      const params = {
        module: 'erp',
        docModel: 'Brand',
        queryName: 'GetBrand',
        Query: {
          brand_type: 'D',
          status: '40'
        }
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        this.brandList = res_content.data_list
      }

      // 获取商品类别
      GetCategoryListByCondition(this.listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          this.goodsTypeOptions = this.processTree(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 处理树形数据，去掉没有children的节点
     * @param {type}
     * @return {type}
     */
    processTree(tree) {
      tree.forEach((node) => {
        if (node.children && node.children.length === 0) {
          node.children = null
        } else if (node.children) {
          this.processTree(node.children)
        }
      })
      return tree
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      ImportDaboClassWarning({ file_path }).then((res) => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          // 1. 将原数组的id获取，形成ids
          const ids = this.formdata.detail_list.map((item) => item.id)
          this.slotDelIds = ids.join(',')
          // 2. 将res_content的id获取，形成ids

          const list = deepClone(res_content)
          if (list) {
            this.selectHandle(list, 'upload')
            this.$refs.uploadTemplate.handleClose()
          }
        } else {
          const { res_content } = res.data
          if (!res_content) return this.$message.error(res.data.res_message)

          const html = '<sapn>' + res_content.map((item) => item.type_name).join('<br/>') + '</span>'
          this.$message.error({
            dangerouslyUseHTMLString: true,
            message: html
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      }).finally(() => {
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
    },

    /**
     * @description: 引用货品选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data, type) {
      data.forEach((item) => {
        item.id = this.$route.query.id || 0
      })
      GetDaboClassVerifyData(data).then((res) => {
        if (res && res.data && res.data.res_content) {
          // 第一步，根据is_valid = false || true  过滤出两组数据
          const validList = res.data.res_content.filter((item) => item.is_valid)
          const invalidList = res.data.res_content.filter((item) => !item.is_valid)
          // is_valid = false 异常提示
          if (invalidList.length > 0) {
            const html = '<sapn>' + invalidList.map((item) => `主播UID [${item.streamer_uid}] 有待生效的单据 [${item.apply_no}] 请取消后再操作`).join('<br/>') + '</span>'
            this.$message.error({
              dangerouslyUseHTMLString: true,
              message: html
            })
          }
          // is_valid = true 正常数据处理
          if (validList.length > 0) {
            // 根据validList的wdt_goods_no从data中过滤出对应的数据
            const result = data.filter((item) => validList.map((item) => item.wdt_goods_no).includes(item.wdt_goods_no))
            const list = type === 'upload' ? result : [...this.formdata.detail_list, ...result]
            const effect_time = this.$refs.formItemCom && this.$refs.formItemCom.formdata.effect_time
            const lose_effect_time = this.$refs.formItemCom && this.$refs.formItemCom.formdata.lose_effect_time
            // 处理时间， 将生效时间和失效时间与formdata的生效时间和失效时间进行赋值
            list.forEach((item) => {
              // 将生效时间和失效时间与formdata的生效时间和失效时间进行赋值
              item.effect_time = effect_time
              item.lose_effect_time = lose_effect_time
            })
            this.$set(this.formdata, 'detail_list', list)
          }
        }
      })
    },

    /**
     * @description: 附件出来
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
        // 表单组件赋值， 去掉detail_list
        this.transferObject = Object.assign({}, data.formValue)
        delete this.transferObject.detail_list
        // 明细获取
        this.getList()
      }
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments() {
      this.$refs.MultipleSelectPop.handleOpen()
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
     * @description: 导入模态框打开
     * @param {type}
     * @return {type}
     */
    importData() {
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
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        // 调用子组件的校验方法
        this.$refs.formItemCom.checkRequired()
          .then((childResult) => {
            if (childResult.valid) {
              // 合并父组件和子组件的表单数据
              const testFormDataCp = {
                ...this.formdata, // 父组件的表单数据
                ...childResult.formData // 子组件的表单数据
              }

              resolve({
                type: 'form',
                valid: true,
                formData: testFormDataCp // 返回合并后的表单数据
              })
            } else {
              reject(childResult.message) // 校验不通过，返回错误
            }
          })
          .catch((error) => {
            reject(error) // 校验不通过，返回错误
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
              return this.$message.error('请选择达人')
            }
            // 如果数据大于200条，需要提示
            if (this.formdata.detail_list.length > 200) {
              return this.$message.error('达人数量不能超过200条')
            }
            // 处理品牌
            this.formdata.detail_list.forEach((item) => {
              if (item.brand_code) {
                const brand = this.brandList.find((brand) => brand.brand_code === item.brand_code)
                item.brand_name = brand ? brand.brand_name : ''
              }
            })
            // 处理商品品类id
            this.formdata.detail_list.forEach((item) => {
              if (item.property_list_ids && item.property_list_ids.length > 0) {
                item.property_id = item.property_list_ids[item.property_list_ids.length - 1]
                // 处理分类名称，按照property_list_ids的顺序拼接
                item.property_name = item.property_list_ids.map((id) => this.findNameById(this.goodsTypeOptions, id)).join('-')
              }
            })

            // 红人平台ID celebrity_platform_id + 主播UID  streamer_uid  + 平台 platform_code + 商品品牌 brand_code  + 商品品类 property_id 相同的时候，提示不能重复
            const uniqueKeys = ['streamer_uid', 'platform_code', 'brand_code', 'property_id']
            const uniqueMap = new Map()
            const duplicateItems = []
            this.formdata.detail_list.forEach((item) => {
              const uniqueKey = uniqueKeys.map((key) => item[key]).join('|')
              if (uniqueMap.has(uniqueKey)) {
                duplicateItems.push(item)
              } else {
                uniqueMap.set(uniqueKey, item)
              }
            })
            if (duplicateItems.length > 0) {
              const duplicateIds = duplicateItems.map((item) => item.streamer_uid)
              // 去重
              const uniqueDuplicateIds = [...new Set(duplicateIds)]
              // 拼接成字符串
              const duplicateIdsStr = uniqueDuplicateIds.join(',')
              return this.$message.error(`主播UID(${duplicateIdsStr})数据重复，请检查`)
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
            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0
              })
            }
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
     * @description: 递归查找树形结构中的名称
     * @param {Array} tree - 树形结构数据
     * @param {string} targetId - 目标ID
     * @return {string|null} - 找到的名称或null
     */
    findNameById(tree, targetId) {
      for (const node of tree) {
        if (node.id === targetId) return node.property_value
        if (node.children && node.children.length > 0) {
          const found = this.findNameById(node.children, targetId)
          if (found) return found
        }
      }
      return null // 未找到返回 null
    },

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    },

    // 日期格式处理
    changeTimeHandle(data) {
      const { type, val } = data
      this.formdata.detail_list.forEach((item) => {
        item.effect_time = type === 'effect_time' ? val : item.effect_time
        item.lose_effect_time = type === 'lose_effect_time' ? val : item.lose_effect_time
      })
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
