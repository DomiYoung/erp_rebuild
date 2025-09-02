<template>
  <!-- spu系列详情组件 -->
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && type === '2'"
    label-width="100px"
  >
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('spu_type') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('spu_type')
              ? 'yellow'
              : ''
          ]"
          label="货品类型"
          prop="spu_type"
        >
          <div
            class="w100"
            @mouseenter="mouseoverType('spu_type')"
            @mouseleave="mouseleaveType('spu_type')"
          >
            <div v-if="show_spu_type" class="tips">
              {{ changeObj["spu_type"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.spu_type"
              :disabled="Object.keys(changeObj).includes('spu_type')||total>0"
              clearable
              placeholder="请输入货品类型"
              filterable
              class="yellow-border filter-item w100"
            >
              <el-option
                v-for="item in baseInfo.sku_goods_type"
                :key="item.sku_goods_type"
                :label="item.sku_goods_name"
                :value="item.sku_goods_type"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('brand_code') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('brand_code')
              ? 'yellow'
              : ''
          ]"
          label="货品品牌"
          prop="brand_code"
        >
          <div
            class="w100"
            @mouseenter="mouseoverType('brand_code')"
            @mouseleave="mouseleaveType('brand_code')"
          >
            <div v-if="show_brand_code" class="tips">
              {{ changeObj["brand_code"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.brand_code"
              :remote-method="remoteBrand"
              :disabled="Object.keys(changeObj).includes('brand_code')||total>0"
              clearable
              placeholder="请输入货品品牌"
              remote
              filterable
              class="yellow-border w100"
              @change="changeBrand"
            >
              <el-option
                v-for="item in brandList"
                :key="item.brand_code"
                :label="item.brand_name"
                :value="item.brand_code"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('status') ? 'red' : '',
          ]"
          label="状态"
        >
          <div
            class="w100"
            @mouseenter="mouseoverType('status')"
            @mouseleave="mouseleaveType('status')"
          >
            <div v-if="show_status" class="tips">
              {{ changeObj["status"] }}
            </div>
            <el-input
              v-trim
              v-model="objFormStatus[formData.status]"
              placeholder=""
              clearable
              filterable
              disabled
              class="w100"
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('spu_class') ? 'red' : '',
          ]"
          label="类型"
          prop="spu_class"
        >
          <div
            class="w100"
            @mouseenter="mouseoverType('spu_class')"
            @mouseleave="mouseleaveType('spu_class')"
          >
            <div v-if="show_spu_class" class="tips">
              {{ changeObj["spu_class"] }}
            </div>
            <el-select
                v-trim
                v-model="formData.spu_class"
                :disabled="
                  Object.keys(changeObj).includes('spu_class')
                "
                clearable
                placeholder="请选择类型"
                filterable
                class="yellow-border w100"
                @change="changeSpuClass"
              >
                <el-option
                  v-for="item in baseInfo.SpuClass"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('spu_no') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('spu_no')
              ? 'yellow'
              : ''
          ]"
          label="编码"
          prop="spu_no"
          status
        >
          <div
            class="w100"
            @mouseenter="mouseoverType('spu_no')"
            @mouseleave="mouseleaveType('spu_no')"
          >
            <div v-if="show_spu_no" class="tips">{{ changeObj["spu_no"] }}</div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('spu_no')"
              v-model="formData.spu_no"
              placeholder="请输入编码"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('property_id') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('property_id')
              ? 'yellow'
              : ''
          ]"
          label="业务分类"
          prop="property_id">
          <div
            class="w100"
            @mouseenter="mouseoverType('property_id')"
            @mouseleave="mouseleaveType('property_id')"
          >
            <div v-if="show_property_id" class="tips">{{ changeObj["property_id"] }}</div>
            <el-cascader
              v-trim
              ref="bussinessCascader"
              :props="lazyProps"
              v-model="formData.businessClfList"
              :key="key"
              :disabled="Object.keys(changeObj).includes('property_id')"
              separator="-"
              clearable
              collapse-tags
              style="width: 100%"
              popper-class="el-cascader-class"
              get-checked-nodes="getCheckedNodes"
              @change="changeNode"
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="财务分类" prop="id">
          <el-input
            v-trim
            v-model="formData.financial_classification"
            placeholder=""
            clearable
            filterable
            disabled
            class="w100"
          />
        </el-form-item>
      </el-col>
      <el-col :span="6" v-if="formData.spu_class === 0">
        <el-form-item
          :class="[
            redList.includes('spu_generations') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('spu_generations')
              ? 'yellow'
              : ''
          ]"
          label="代际"
          prop="spu_generations">
          <div
            class="w100"
            @mouseenter="mouseoverType('spu_generations')"
            @mouseleave="mouseleaveType('spu_generations')"
          >
            <div v-if="show_spu_generations" class="tips">{{ changeObj["spu_generations"] }}</div>
            <el-input
              v-trim
              v-model="formData.spu_generations"
              :disabled="Object.keys(changeObj).includes('spu_generations')||total>0"
              placeholder="请输入"
              oninput="value=value.replace(/^0|[^0-9]/g,'')"
              clearable
              filterable
            />
           </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row class="common-flex">
      <el-col :span="6" v-if="formData.spu_class === 0">
        <el-form-item
          :class="[
            redList.includes('relation_spu_no') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('relation_spu_no')
              ? 'yellow'
              : ''
          ]"
          label="主SPU"
          prop="relation_spu_no"
        >
          <div
            class="w100"
            @mouseenter="mouseoverType('relation_spu_no')"
            @mouseleave="mouseleaveType('relation_spu_no')"
          >
            <div v-if="show_relation_spu_no" class="tips">
              {{ changeObj["relation_spu_no"] }}
            </div>
            <el-select
              v-trim
              v-model="formData.relation_spu_no"
              :remote-method="remoteSpuNo"
              :disabled="Object.keys(changeObj).includes('relation_spu_no')"
              clearable
              placeholder="请输入主SPU"
              remote
              filterable
              class="yellow-border w100"
            >
              <el-option
                v-for="item in spuNoList"
                :key="item.spu_no"
                :label="item.spu_name"
                :value="item.spu_no"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="数据来源">
          <el-input
            v-trim
            v-model="formData.data_source_name"
            placeholder="请输入数据来源"
            clearable
            filterable
            disabled
            class="w100"
          />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="来源编号" prop="source_no">
          <el-input
            v-trim
            v-model="formData.source_no"
            placeholder=""
            clearable
            filterable
            disabled
            class="w100"
          />
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('spu_name') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('spu_name')
              ? 'yellow'
              : ''
          ]"
          label="名称"
          prop="spu_name"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('spu_name')"
            @mouseleave="mouseleaveType('spu_name')"
          >
            <div v-if="show_spu_name" class="tips">
              {{ changeObj["spu_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="Object.keys(changeObj).includes('spu_name')"
              v-model.trim="formData.spu_name"
              placeholder="请输入货品名称（全名）"
              clearable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item
          :class="[
            redList.includes('spu_short_name') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('spu_short_name')
              ? 'yellow'
              : ''
          ]"
          label="简称"
          prop="Uq_spu_short_name"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('spu_short_name')"
            @mouseleave="mouseleaveType('spu_short_name')"
          >
            <div v-if="show_spu_short_name" class="tips" >
              {{ changeObj["spu_short_name"] }}
            </div>
            <el-input
              v-trim
              v-model.trim="formData.spu_short_name"
              :disabled="Object.keys(changeObj).includes('spu_short_name')"
              placeholder=" 请输入货品名称（简称）"
              clearable
              filterable
            ></el-input>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import { GetBaseDataInt, GetBrandList } from '@/api/common'
import commonMixin from '@/utils/mixins/commonMixin.js'
import {
  SetSPU,
  GetChangeApplyCurrentFiled,
  GetChangeApplyEditFiled,
  GetFinancialClass,
  GetSecond,
  GetCategoryTypeList // 获取货品类型的下拉数据源
} from '@/api/product'
import { debounce } from 'lodash'
export default {
  name: 'CmtSpuDetail',
  mixins: [commonMixin],
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    },
    // spu 关联sku数量
    total: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    const self = this
    return {
      key: 0,
      brandList: [],
      redList: [], // 红色标识
      changeObj: {}, // 锁定字段
      changeObjRed: {},
      changeObjYellow: {},
      submitLoading: false,
      submitReviewLoading: false,
      objFormStatus: {
        10: '禁用',
        20: '草稿',
        30: '审批中',
        40: '正常'
      },
      formData: {
        spu_type: '',
        spu_name: '',
        spu_short_name: '',
        data_source_name: 'OAK',
        source_no: '',
        data_source: 0,
        brand_name: '',
        status_name: '',
        status: 20,
        businessClfList: [],
        property_id: '',
        spu_class: '',
        relation_spu_no: '',
        spu_generations: '',
      },
      baseInfo: {},
      spuNoList: [], // spu编码列表
      iconShow: false,
      show_spu_type: false,
      show_brand_no: false,
      show_brand_code: false,
      show_spu_short_name: false,
      show_spu_name: false,
      show_spu_no: false,
      show_relation_spu_no: false,
      show_status: false,
      show_property_id: false,
      show_spu_generations: false,
      show_spu_class: false,
      rules: {
        spu_type: [
          { required: true, message: '请填写货品类型', trigger: 'blur' }
        ],
        brand_code: [
          { required: true, message: '请填写货品品牌', trigger: 'blur' }
        ],
        spu_no: [
          { required: true, message: '请填写编码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (this.formData.data_source_name === 'OAK' && value.length > 7) {
                callback(new Error('SPU编码长度应小于8位'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ],

        spu_name: [
          { required: true, message: '请填写名称', trigger: 'blur' }
        ],
        relation_spu_no: [
          { required: true, message: '请填写主SPU', trigger: 'blur' }
        ],
        spu_generations: [
          { required: true, message: '请填写代际', trigger: 'blur' }
        ],
        spu_class:[
        { required: true, message: '请选择类型', trigger: 'change' }
        ]

      },
      lazyProps: {
        lazy: true,
        lazyLoad(node, resolve) {
          if (!self.firstNode || !self.firstResolve) {
            if (node.level === 0) {
              self.firstNode = node
              self.firstResolve = resolve
              self.generateData(node, resolve)
            }
            return
          }
          self.generateData(node, resolve)
        }
      }
    }
  },
  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
        }
      },
      immediate: true,
      deep: true
    }
  },

  methods: {
    // 更新级联组件-业务分类
    handleKey() {
      this.key++
    },
    changeNode(node) {
      if (node) {
        this.formData.property_id = node.slice(-1)[0]
        // 根据业务分类获取财务分类名称
        this.getFinancialClass(this.formData.property_id)
      }
    },
    // 根据业务分类获取财务分类名称
    getFinancialClass(property_id) {
      if (property_id) {
        GetFinancialClass({
          property_id
        }).then((response) => {
          if (response.data.res_status_code === '0') {
            if (response.data.res_content) {
              this.formData.financial_classification = response.data.res_content[0].finance_property_value
              this.$forceUpdate()
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    /**
     * @description:
     * @param {*} node
     * @param {*} resolve
     * @return {*}
     */
    generateData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      const params = level >= 1 ? { parent_id: value, level: level } : { parent_id: 0, level: 0 }
      GetSecond(params).then((response) => {
        let nodes = []
        const res_content = response.data.res_content
        nodes = res_content.map((item) => {
          const isLeaf = item.is_need_child
          return {
            label: item.property_value,
            value: item.id,
            leaf: !isLeaf, // false 会展示拓展按钮
            disabled: item.status === 10
          }
        })
        // 通过调用resolve将子节点数据返回，通知组件数据加载完成
        resolve(nodes)
      })
    },
    formatData() {
      this.getFinancialClass(this.formData.property_id)
      this.handleKey()
    },
    async initFormData(formData) {
      const obj = {}
      if (formData.property_ids) {
        const arr = formData.property_ids
        this.$set(formData, 'businessClfList', arr)
      }
      if (formData.relation_spu_no && formData.relation_spu_name ) {
        this.spuNoList = [
          {
            spu_no: formData.relation_spu_no,
            spu_name: formData.relation_spu_name 
          }
        ]
      }
      await this.getLockInfo(formData)
      if (this.applyId) {
        // 查询当前变更字段
        GetChangeApplyCurrentFiled({
          id: this.applyId
        }).then(response => {
          if (response.data.res_status_code === '0') {
            this.redList = response.data.res_content.map(item => item.value)
            const changeArr = response.data.res_content
            let isChangeCfy = false
            changeArr.forEach(item => {
              const key = item.value
              if (key === 'property_id') {
                isChangeCfy = true
              }
              if (key === 'relation_spu_no') {
                this.spuNoList = [
                  {
                    spu_no: item.current_value,
                    spu_name: item.current_value_text
                  }
                ]
              }
              obj[key] = item.current_value
              this.changeObjRed[key] = item.title
            })
            this.formData = { ...formData, ...obj }
            if (isChangeCfy) {
              this.formData.businessClfList = JSON.parse(this.formData.property_id)
              this.formData.property_id = this.formData.businessClfList[ this.formData.businessClfList.length - 1]
            }
             // 转化为数字
            this.formData.spu_type = Number(this.formData.spu_type)
            this.formData.spu_class = Number(this.formData.spu_class)
            this.getBrandName(this.formData.brand_code)
            this.$emit('finishAll')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.remoteBrand(formData.brand_name)
        this.formData = { ...this.formData, ...formData }
        this.formatData()
      }
      this.$emit('finish')
    },
    filterObjKeys(obj, keys) {
      return Object.keys(obj).reduce((newData, key) => {
        if (!keys.includes(key)) {
          newData[key] = obj[key]
        }
        return newData
      }, {})
    },
    getLockInfo(formData) {
      // 锁定字段
      GetChangeApplyEditFiled({
        business_id: formData.id,
        business_type: 1
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const changeArr = response.data.res_content
          changeArr.forEach(item => {
            const key = item.value
            this.changeObjYellow[key] = item.title
          })
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 根据品牌code获取对应名称
    getBrandName(brand_code) {
      GetBrandList({ brand_code: brand_code, is_use: false }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
          this.initBrandList = [...this.brandList]
          this.formData.brand_name = res.data.res_content[0].brand_name
          this.formatData()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    changeSpuName(e) {
      this.$forceUpdate(e)
    },

    // 初始化数据，请求接口
    initInfo() {
      GetBaseDataInt({
        codetypes: 'SpuClass'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'baseInfo', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 获取货品类型的下拉数据源
      GetCategoryTypeList().then((res) => {
        if (res.data.res_status_code === '0') {
          const temp = {}
          temp.sku_goods_type = res.data.res_content
          this.baseInfo = { ...this.baseInfo, ... temp }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 鼠标移入
    mouseoverType(str) {
      if (
        Object.keys(this.changeObj).includes(str)
      ) {
        if (str === 'status' && !this.applyId) {
          return
        }

        const flag = 'show_' + str
        this[flag] = true
      }
    },
    // 鼠标离开
    mouseleaveType(str) {
      const flag = 'show_' + str
      this[flag] = false
    },
    changeBrand() {
      // 同步SPU代际名称以及简称
      if (this.formData.brand_code) {
        const findItem = this.initBrandList.find(
          item => item.brand_code === this.formData.brand_code
        )
        if (findItem) {
          this.formData.brand_name = findItem.brand_name
        }
      } else {
        this.brandList = []
        this.formData.brand_name = ''
      }
      this.formData.relation_spu_no = ''
    },
    // 删除，禁用
    SetSPU() {
      SetSPU({ status: this.formData.relation_spu_no }).then(res => {
        if (res.data.res_status_code === '0') {
          // this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 提交
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtSpu', this.formData)
        } else {
          return false
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },
    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false, status: 40 }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
          this.initBrandList = [...this.brandList]
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    remoteSpuNo(query) {
      if (query) {
        this.getSpuNo(query)
      } else {
        this.spuNoList = []
      }
    },
    /**
     * @description: 获取上代spu编码
     * @param {*} name
     * @return {*}
     */
     getSpuNo: debounce(async function(query) {
      const obj = {
        spu_class: 1,
        spu_name: query,
        brand_code: this.formData.brand_code
      }
      const params = {
        docModel: 'ProductSPU',
        queryName: 'GetProductSPU',
        query: {
          ...obj
        },
        page_no: 1,
        page_size: 999
      }
      this.spuNoList = await this.GetPageList(params)
    }),

    // 切换类型，清楚信息
    changeSpuClass() {
      this.formData.relation_spu_no = ''
      this.formData.spu_generations = ''
    }
  }
}
</script>
<style lang="scss" scoped>
::v-deep .el-form-item__content {
  display: flex;
  align-items: center;
}
::v-deep .el-icon-warning {
  display: none;
  line-height: 28px;
}

::v-deep .el-input-group__prepend {
  background: none;
  border: none;
  padding-right: 0;
  padding-left: 10px;
  color: #606266;
}
::v-deep .el-input-group--prepend {
  .el-input__inner {
    border: none;
    padding-left: 5px;
  }
}

::v-deep .el-form-item.is-error .el-input-group {
  border-color: #f56c6c;
}
::v-deep .el-form-item__content .el-input-group {
  border: 1px solid #ebeef5;
}
.common-waring-area {
  margin-bottom: 22px;
}
.tips {
  color: WHITE;
  font-size: 12px;
  line-height: 1;
  background: #f59a23;
  padding-top: 4px;
  position: absolute;
  bottom: 100%;
  left: 0;
}
.red{
  .tips{
     background: red;
  }
}
.wh180 {
  width: 180px;
}
.spu-tips {
  word-break: break-all;
  padding-left: 10px;
  color: #008080;
  font-size: 12px;
  display: flex;
  align-items: flex-end;
  height: 27px;
}
.tips-title {
  padding-right: 5px;
  font-size: 17px;
  min-width: 78px;
}
.red {
  ::v-deep .el-form-item__label {
    color: red;
  }
}
.yellow {
  ::v-deep .el-input--mini {
   border-color: #f59a23 !important;
    & .el-input__inner {
      border-color: #f59a23;
    }
  }
}
.flex {
  display: flex;
}
.max-width {
  width: 100%;
}

</style>
<style lang="scss">
.el-cascader-class .el-cascader-menu__wrap{
 height: 400px !important;
}
</style>