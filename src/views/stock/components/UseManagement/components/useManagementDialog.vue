<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2024-08-21 17:22:33
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-03-13 13:29:44
 * @FilePath: \maple\src\views\demandPlanning\WeekRatioSettings\components\WeekRatioSetDialog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" :title="formdata.id? '编辑' : '新增'" width="500px">
    <el-form
      ref="formdata"
      :model="formdata"
      :rules="rules"
      label-position="right"
      label-width="140px"
    >
      <el-form-item label="关联目的" prop="purpose_id">
        <el-select
          v-model="formdata.purpose_id"
          :remote-method="remotePurposeList"
          remote
          clearable
          class="w100"
          placeholder="请选择"
          filterable
        >
          <el-option
            v-for="item in purposeList"
            :key="item.id"
            :label="item.purpose"
            :value="item.id"
            :disabled="item.status === 0"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="用途名称" prop="use">
        <el-input
          v-model="formdata.use"
          clearable
          placeholder="请填写"
        />
      </el-form-item>
      <el-form-item label="财务入账科目" prop="financial_entry_account">
        <el-select
          v-model="formdata.financial_entry_account"
          clearable
          class="w100"
          placeholder="请选择"
        >
          <el-option
            v-for="item in baseInfo.GoodsSampleFinancialEntryAccount"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="辅助核算项目" prop="auxiliary_accounting_project">
        <el-select
          v-model="formdata.auxiliary_accounting_project"
          clearable
          multiple
          class="w100"
          placeholder="请选择"
        >
          <el-option
            v-for="item in baseInfo.auxiliary_accounting_project"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="成本中心" prop="cost_center_nos">
        <el-select
          v-model="formdata.cost_center_nos"
          clearable
          class="w100"
          multiple
          collapse-tags
          placeholder="请选择"
          filterable
        >
          <el-option
            v-for="item in costCenterList"
            :key="item.cost_center_no"
            :label="item.cost_center_name"
            :value="item.cost_center_no"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="最高申请数量" prop="max_sku_num">
        <el-input
          v-model="formdata.max_sku_num"
          clearable
          placeholder="请填写"
        />
      </el-form-item>
      <el-form-item label="是否需要归还样品" prop="is_return_sample">
        <el-select
          v-model="formdata.is_return_sample"
          clearable
          class="w100"
          placeholder="请选择"
          @keyup.enter.native="handleFilter"
        >
          <el-option
            v-for="item in baseInfo.common_bool"
            :key="item.value"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="用途说明" prop="remark">
        <el-input
          v-model="formdata.remark"
          clearable
          placeholder="请填写"
        />
      </el-form-item>
    </el-form>
    <span slot="footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button :loading="loading" type="primary" @click="handleSubmit">确认</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { deepClone } from '@/utils/index'
import _ from 'lodash'
import commonListApis from '@/api/commonPage/commonList.js'
import { GetBaseData } from '@/api/common'
import Apis from '@/api/ypOrder/baseConfig'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  mixins: [commonMixin],
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {},
      loading: false,
      purposeList: [],
      costCenterList: [],
      baseInfo: {},
      rules: {
        purpose_id: [
          { required: true, message: '不能为空', trigger: 'change' }
        ],
        use: [
          { required: true, message: '不能为空', trigger: 'change' }
        ],
        financial_entry_account: [
          { required: true, message: '不能为空', trigger: 'change' }
        ],
        max_sku_num: [
          { required: true, message: '不能为空', trigger: 'change' },
          { pattern: /^\d+$/, message: '必须为自然数', trigger: 'change' }
        ],
        is_return_sample: [
          { required: true, message: '不能为空', trigger: 'change' }
        ],
        remark: [
          { required: true, message: '不能为空', trigger: 'change' }
        ]
      }
    }
  },
  created() {
    this.getInfo()
    // 获取成本中心
    this.GetCostCenterList()
  },
  methods: {

    /**
     * @description: 打开新增弹框
     * @return {*}
     */
    handleOpenDialog() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
        this.$refs['formdata'].resetFields()
        this.formdata = deepClone(this.objData)
        // 辅助核算项目
        if (this.formdata.auxiliary_accounting_project) {
          this.$set(this.formdata, 'auxiliary_accounting_project', this.formdata.auxiliary_accounting_project.split(','))
        }
        // 成本中心
        if (this.formdata.cost_center_nos) {
          this.$set(this.formdata, 'cost_center_nos', this.formdata.cost_center_nos.split(','))
        }
        // 远程搜索回显关联目的
        this.formdata.purpose && this.remotePurposeList(this.formdata.purpose)
      })
    },

    /**
     * @description: 查询下拉数据源
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: 'GoodsSampleFinancialEntryAccount,auxiliary_accounting_project,common_bool'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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

    GetPurposeList: _.debounce(async function(query) {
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

        const res = await commonListApis.GetDocumentPageList(paramsObj)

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
     * @description: 获取成本中心的下来数据源
     * @param {*} query
     * @return {*}
     */

    async GetCostCenterList() {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'MainDataCostCenter',
          queryName: 'GetCostCenterList',
          Query: {
            status: '40'
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'erp',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.costCenterList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    },

    /**
     * @description: 点击保存
     * @return {*}
     */
    async handleSubmit() {
      this.$refs['formdata'].validate(async valid => {
        if (!valid) {
          return
        }

        const params = this.onConvertArraysToStrings(this.formdata)

        this.loading = true // 开始加载
        try {
          const response = await Apis.SaveUse(params)
          if (response.data.res_status_code === '0') {
            this.$message.success('操作成功')
            this.dialogVisible = false // 关闭对话框
            // 如果需要，这里可以添加一些成功后的逻辑，比如刷新列表
            this.$emit('update-list') // 发出更新列表的事件
          } else {
            this.$message.error(response.data.res_message)
          }
        } catch (error) {
          this.$message.error('请求发生错误')
        } finally {
          this.loading = false // 结束加载
        }
      })
    }
  }
}
</script>

