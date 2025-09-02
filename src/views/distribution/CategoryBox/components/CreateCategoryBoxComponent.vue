<!-- 类目箱规 -->
<template>
  <div class="fx-orderlist-wrapper" >
    <el-form ref="ruleForm" :model="formdata" :rules="rules" :disabled="orderFlag===3" class="pd10" label-width="135px">
      <el-row >
        <el-col :span="6">
          <el-form-item label="京东SKUID" prop="sku_id">
            <el-input v-trim v-model="formdata.sku_id" disabled placeholder="请输入京东SKUID" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="旺店通编码" prop="wdt_spec_no">
            <el-input
              v-trim
              v-model="formdata.wdt_spec_no"
              disabled
              placeholder="请输入旺店通编码"
              clearable
              filterable
              @keyup.enter.native="getWdtSpecNo"
              @blur="getWdtSpecNo"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="京东SKU名称" prop="sku_name">
            <el-input v-trim v-model="formdata.sku_name" disabled placeholder="请输入京东SKU名称" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="旺店通SKU名称" prop="wdt_goods_name">
            <el-input v-trim v-model="formdata.wdt_goods_name" disabled placeholder="请输入旺店通SKU名称" clearable filterable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="6">
          <el-form-item label="京东价" prop="price">
            <el-input v-trim v-model="formdata.price" disabled placeholder="请输入京东价" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="一级类目" prop="first_category">
            <el-input v-trim v-model="formdata.first_category" placeholder="请输入一级类目" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="二级类目" prop="second_category">
            <el-input v-trim v-model="formdata.second_category" placeholder="请输入二级类目" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="三级类目" prop="third_category">
            <el-input v-trim v-model="formdata.third_category" placeholder="请输入三级类目" clearable filterable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="6">
          <el-form-item label="规格型号" prop="spec">
            <el-input v-trim v-model="formdata.spec" placeholder="请输入规格型号" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单位" prop="unit">
            <el-input v-trim v-model="formdata.unit" placeholder="请输入单位" clearable filterable/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="折扣率" prop="discount_rate">
            <el-input v-trim v-model="formdata.discount_rate" placeholder="请输入折扣率" clearable filterable/>
          </el-form-item>
        </el-col>
        <!-- <el-col :span="6">
          <el-form-item label="有效时间" prop="expire_date">
            <el-date-picker
              v-model="formdata.expire_date"
              type="date"
              placeholder="请选择时间"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </el-col> -->
      </el-row>
    </el-form>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import {
  SaveCategoryGoods // 保存
} from '@/api/categoryBox/categoryBoxTableList'
import { GetProductInfoByCondition } from '@/api/common'
import ApiForm from '@/api/commonPage/commonForm.js'
export default {
  name: 'CreateCategoryBoxComponent',
  components: {
  },
  directives: {
    waves
  },

  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }

  },
  data() {
    return {
      formdata: {

      },
      baseInfo: {},
      exportFlag: false,
      rules: {
        sku_id: [
          {
            required: true,
            message: '京东SKUID不能为空',
            trigger: 'blur'
          }
        ],
        wdt_spec_no: [
          {
            required: true,
            message: '旺店通编码不能为空',
            trigger: 'blur'
          }
        ],
        sku_name: [
          {
            required: true,
            message: '京东SKU名称不能为空',
            trigger: 'blur'
          }
        ],
        price: [
          {
            required: true,
            message: '京东价不能为空',
            trigger: 'blur'
          }
        ],

        discount_rate: [
          {
            required: true,
            message: '折扣率不能为空',
            trigger: 'blur'
          },
          {
            validator: function(rule, value, callback) {
              const regex = /^\d+(\.\d+)?$/
              if (!regex.test(value)) {
                callback(new Error('只能输入数字'))
              } else if (value < 0.94 || value > 1) {
                callback(new Error('折扣率必须在 0.94 到 1 之间'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ],
        expire_date: [
          {
            required: true,
            message: '有效期不能为空',
            trigger: 'change'
          }
        ]

      }

    }
  },
  computed: {

  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = Object.assign({}, list)
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    const {
      id,
      type
    } = this.$route.query
    /**  只有去编辑修改时候才会进到这里 */
    id && (+type === 2) && (this.getDetail({ id }))
  },
  mounted() {},
  methods: {

    /**
       * @description: 获取详情
       * @param {type}
       * @return {type}
       */
    getDetail(el) {
      const queryData = {
        DocModel: 'JDCategoryGoods',
        queryName: 'GetJDCategoryGoods',
        id: el.id
      }
      const params = {
        module: 'recon',
        params: { ...queryData }
      }
      ApiForm.GetDocumentById({ ...params }).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content.info
          this.formdata = Object.assign({}, list)
          this.$emit('updateFormdata', this.formdata) // 向组件抛出数据，用于保存并提交按钮的控制
          this.$emit('closeLoading', false) // 关闭详情loading
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 根据旺店通编码查询旺店通SKU名称
     * @return {*}
     */
    getWdtSpecNo() {
      if (this.formdata.wdt_spec_no) {
        GetProductInfoByCondition({ goods_name: this.formdata.wdt_spec_no }).then(response => {
          if (response.data.res_status_code === '0') {
            if (response.data.res_content.length > 0) {
              this.$set(this.formdata, 'wdt_goods_name', response.data.res_content[0].goods_name)
            } else {
              this.formdata.wdt_goods_name = ''
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.formdata.wdt_goods_name = ''
      }
    },

    /**
       * @description：保存
       * @param {type}
       * @return {type}
       */

    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          var data = {}
          data = Object.assign({}, this.formdata)
          type === 1 && this.$emit('openSubmitSaveLoading', true)
          SaveCategoryGoods(data).then(response => {
            type === 1 && this.$emit('closeSubmitSaveLoading', false)
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    }
  }
}

</script>

<style lang="scss" scoped>

</style>
