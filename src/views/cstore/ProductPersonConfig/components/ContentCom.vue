<template>
  <!-- 编辑弹框 -->
  <el-dialog
    v-if="dialogEditVisible"
    :visible.sync="dialogEditVisible"
    :append-to-body="true"
    title="编辑"
    width="25%">
    <!-- 表格 -->
    <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="120px">
      <el-form-item label="平台货品ID" prop="ad_bill_time">
        <el-input v-model="formdata.api_goods_id" disabled placeholder="平台货品ID"/>
      </el-form-item>
      <el-form-item label="店铺名称" prop="shop_name">
        <el-input v-model="formdata.shop_name" disabled placeholder="店铺名称"/>
      </el-form-item>
      <el-form-item label="品牌" prop="brand_code">
        <el-select
          v-model="formdata.brand_code"
          :remote-method="
            (query) => {
              remoteMethod(query, 'GetBrandListForRemote', 'brandList');
            }
          "
          clearable
          placeholder="请选择"
          remote
          filterable
          class="w100"
        >
          <el-option
            v-for="item in brandList"
            :key="item.strValue"
            :label="item.strKey"
            :value="item.strValue"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="类目" prop="property_ids">
        <el-cascader
          ref="ProductPersonConfigCascader"
          :props="lazyProps"
          v-model="formdata.property_ids"
          clearable
          class="w100"
        />
      </el-form-item>
      <el-form-item label="快递费占比" prop="express_fee_rate">
        <el-input-number
          v-model="formdata.express_fee_rate"
          :min="0"
          :controls="false"
          placeholder="请输入"
          clearable
          class="inputNum w100"
        />
      </el-form-item>
      <el-form-item label="负责人" prop="responsible_user">
        <el-input v-model="formdata.responsible_user" placeholder="负责人"/></el-input>
      </el-form-item>
      <el-form-item label="负责人主管" prop="responsible_super">
        <el-input v-model="formdata.responsible_super" placeholder="负责人主管"/></el-input>
      </el-form-item>
      <el-form-item label="开始生效时间" prop="start_time">
        <el-date-picker
          :clearable="true"
          v-model="formdata.start_time"
          type="date"
          placeholder="开始生效时间"
          value-format="yyyy-MM-dd"
          style="width:100%"
          format="yyyy-MM-dd"
        />
      </el-form-item>
      <el-form-item label="结束生效时间" prop="end_time">
        <el-date-picker
          :clearable="true"
          v-model="formdata.end_time"
          type="date"
          placeholder="结束生效时间"
          style="width:100%"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogEditVisible = false">取消</el-button>
      <el-button :loading="submitLoading" type="primary" @click="submitForm">确认</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { EexcuteDataSource } from '@/api/system'
import _ from 'lodash'
import FormApis from '@/api/commonPage/commonForm.js'
import {
  GetBusinessProperty,
  GetSecondBusinessProperty
} from '@/api/cstore/productBusinessProperty'
import { debounce } from 'lodash'
export default {
  props: {
    id: {
      type: Number,
      default: null
    }
  },
  data() {
    const self = this
    return {
      formdata: {},
      submitLoading: false,
      dialogEditVisible: false,
      ruleForm: {
        express_fee_rate: [
          { required: true, message: '请输入快递费占比', trigger: 'blur' }
        ],
        brand_code: [
          { required: true, message: '请选择品牌', trigger: 'blur' }
        ],
        property_ids: [
          { required: true, message: '请选择类目', trigger: 'blur' }
        ],
        end_time: [
          { required: true, message: '请选择结束生效时间', trigger: 'change' }
        ],
        start_time: [
          { required: true, message: '请选择开始生效时间', trigger: 'change' }
        ]
      },
      brandList: [],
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
  methods: {
    /**
     * @description: 打开弹框
     * @param {*} row
     * @return {*}
     */
    openHandle() {
      this.dialogEditVisible = true
      this.$nextTick(() => {
        this.getDetails()
      })
    },

    /**
     * @description: 详情接口
     * @param {*} row
     * @return {*}
     */
    getDetails() {
      const queryData = {
        docModel: 'ProductPersonConfigHistory',
        queryName: 'GetPropertyConfigHistory',
        id: this.id
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      FormApis.GetDocumentById({
        ...params
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const { info } = response.data.res_content
          this.formdata = info
          this.generateData(this.firstNode, this.firstResolve)
          this.getRemoteOption()
        }
      })
    },

    /**
     * @description: 保存
     * @param {*} row
     * @return {*}
     */
    submitForm() {
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          this.submitLoading = true
          const { property_ids } = this.formdata
          if (property_ids.length > 0) {
            this.formdata.property_id = property_ids[property_ids.length - 1]
          }
          const formData = {
            docModel: 'ProductPersonConfigHistory',
            'formData': JSON.stringify({ ...this.formdata })
          }
          const params = {
            module: 'erp',
            params: { ...formData }
          }
          FormApis.SaveDocument(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.dialogEditVisible = false
              this.$emit('submitForm')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
            .finally(() => {
              this.submitLoading = false
            })
        }
      })
    },

    /**
     * @description: 远程搜索
     * @param {*} row
     * @return {*}
     */
    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    GetGoodsList: debounce(async function(query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this[list] = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 编辑/查看详情时获取远程搜索下拉列表
     * @param {*} row
     * @return {*}
     */
    getRemoteOption() {
      const configList = ['brand']
      configList.forEach((element) => {
        this[element + 'List'] = []
        this[element + 'List'].push({
          strValue:
            this.formdata[
              element + '_code'
            ],
          strKey: this.formdata[element + '_name']
        })
      })
    },

    /**
     * @description: 类目懒加载
     * @param {*} row
     * @return {*}
     */
    generateData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      const params = level >= 1 ? { parent_id: value } : { property_level: 0 }
      const Api = level >= 1 ? GetSecondBusinessProperty : GetBusinessProperty
      Api(params).then((response) => {
        let nodes = []
        const { res_content } = response.data
        nodes = res_content.map((item) => {
          const isLeaf = item.is_need_child
          return {
            label: item.property_value,
            value: item.id,
            leaf: !isLeaf
          }
        })
        resolve(nodes)
      })
    }
  }
}
</script>
