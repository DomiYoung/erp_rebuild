<template>
  <!-- 新增/编辑 运费规则 -->
  <div>
    <el-dialog :visible.sync="dialogPostFeeVisible" :close-on-click-modal="false" :append-to-body="true" title="运费规则配置" width="800px">
      <el-form ref="postFeeForm" :rules="postFeeRules" :model="postFeeFormdata" label-position="right" label-width="130px">
        <el-form-item label="运费规则名称" prop="rule_name">
          <el-row>
            <el-col :span="2"> <el-input v-trim v-model="postFeeFormdata.rule_name" :disabled="ruleType == 'edit'" placeholder="请输入运费规则名称" clearable style="width:360px;"/></el-col>
            <el-col :span="2" :offset="15"> <el-checkbox v-model="checked">采用运费资费配置</el-checkbox></el-col>
          </el-row>
        </el-form-item>
        <el-form-item v-if="checked" label="规则名称" prop="logistics_price_rule_name">
          <el-select v-trim v-model="postFeeFormdata.logistics_price_rule_name" filterable clearable style="width:360px;" placeholder="请选择规则名称" >
            <el-option v-for="item in LogisticsRuleList" :key="item.rule_name" :label="item.rule_name" :value="item.rule_name" />
          </el-select>
        </el-form-item>
        <el-table v-if="!checked" key="3" :data="postFeeFormdata.rule_detail" border fit stripe highlight-current-row style="width: 100%;" height="300">
          <el-table-column label="操作" prop="default_field_sort" width="80" align="center">
            <template slot-scope="scope">
              <el-button type="text" size="mini" icon="el-icon-plus" @click="handleAddRow(scope.$index+1,scope.row)" />
              <el-button v-if="postFeeFormdata.rule_detail.length !== 1" type="text" size="mini" icon="el-icon-delete" style="color:red;font-size: 15px;" @click="handleDeleteRow(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column label="仓库" prop="warehouse_no" align="left" width="260">
            <template slot-scope="scope">
              <el-select v-trim v-model="scope.row.warehouse_no" filterable placeholder="请选择仓库" style="width:100%;">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="首重" prop="first_weight_price" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.first_weight_price" :min="0" type="number" size="mini" />
            </template>
          </el-table-column>
          <el-table-column label="续重" prop="second_weight_price" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.second_weight_price" :min="0" type="number" size="mini"/>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogPostFeeVisible = false">取消</el-button>
        <el-button :loading="postFeeRuleBtnLoading" type="primary" @click="handleSubmitPostFeeRule">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetWarehouseListIncludeAll, InsertPostFeeRule, GetPostFeeRuleById, UpdatePostFeeRule, GetKDLogisticsInfo, GetLogisticsRuleInfo } from '@/api/onlineCelebrity/redManAccountConf'
export default {
  name: 'FreightRules',
  props: {
    ruleType: {
      type: String,
      default: String
    },
    ruleId: {
      type: Number
    }
  },
  data() {
    return {
      dialogPostFeeVisible: false,
      postFeeRuleBtnLoading: false,
      warehouseList: [],
      carrierList: [], // 承运商下拉
      LogisticsRuleList: [], // 规则名称下拉
      postFeeRules: {
        rule_name: [
          { required: true, message: '请输入运费规则名称', trigger: 'blur' }
        ],
        logistics_price_rule_name: [
          { required: true, message: '请输入规则名称', trigger: 'blur' }
        ]
      },
      checked: false,
      postFeeFormdata: {
        rule_name: '',
        freight_rule_config_type: 0,
        logistics_price_rule_name: '', // 规则名称
        rule_detail: [
          {
            warehouse_no: ' ',
            first_weight_price: '',
            second_weight_price: ''
          }
        ]
      },
      type: 'create',
      id: null,
      formdata: {}
    }
  },
  watch: {
    ruleId(val) {
      if (val) {
        this.id = val
      }
    },
    ruleType(val) {
      if (val) {
        this.type = val
      }
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    getFormdata() {
      let id
      if (this.id) id = this.id
      GetPostFeeRuleById({ id }).then(res => {
        if (res.data.res_status_code === '0') {
          this.postFeeFormdata.freight_rule_config_type = res.data.res_content.freight_rule_config_type
          if (this.postFeeFormdata.freight_rule_config_type === 0) {
            this.checked = false
          } else {
            this.checked = true
          }
          this.formdata = res.data.res_content
          this.postFeeFormdata.rule_name = res.data.res_content.rule_name
          this.postFeeFormdata.logistics_price_rule_name = res.data.res_content.logistics_price_rule_name
          this.postFeeFormdata.rule_detail = res.data.res_content.rule_detail
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetWarehouseListIncludeAll().then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 承运商下拉
      GetKDLogisticsInfo().then(response => {
        if (response.data.res_status_code === '0') {
          this.carrierList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 规则名称下拉
      GetLogisticsRuleInfo().then(response => {
        if (response.data.res_status_code === '0') {
          this.LogisticsRuleList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleVisible() {
      // console.log(this.ruleType)
      this.postFeeRuleBtnLoading = false
      this.dialogPostFeeVisible = true
      this.$nextTick(() => {
        if (this.ruleType === 'create') {
          this.$refs['postFeeForm'].resetFields()
          this.checked = false
          this.postFeeFormdata = {
            rule_name: '',
            freight_rule_config_type: 0,
            logistics_price_rule_name: '', // 规则名称
            rule_detail: [
              {
                warehouse_no: ' ',
                first_weight_price: '',
                second_weight_price: ''
              }
            ]
          }
        } else if (this.ruleType === 'edit') {
          this.$refs['postFeeForm'].clearValidate() // 清除验证
          this.getFormdata()
        }
      })
    },
    // 新增运费规则保存
    handleSubmitPostFeeRule() {
      this.$refs.postFeeForm.validate(valid => {
        if (valid) {
          // 不能为空
          if (this.checked === false) {
            // 没有选中该字段为0
            this.postFeeFormdata.freight_rule_config_type = 0
            this.postFeeFormdata.logistics_price_rule_name = ''
          } else {
            this.postFeeFormdata.freight_rule_config_type = 1
            this.postFeeFormdata.rule_detail = [
              {
                warehouse_no: ' ',
                first_weight_price: '',
                second_weight_price: ''
              }
            ]
          }
          if (this.postFeeFormdata.freight_rule_config_type === 0) {
            const isEmpty = this.postFeeFormdata.rule_detail.some(item => item.warehouse_no === '' || item.first_weight_price === '' || item.second_weight_price === '')

            if (isEmpty) {
              return this.$message({
                type: 'error',
                message: '请填写完整信息'
              })
            }
          }

          this.postFeeRuleBtnLoading = true
          if (this.type === 'create') {
            // 新建
            InsertPostFeeRule(this.postFeeFormdata).then(res => {
              if (res.data.res_status_code === '0') {
                this.postFeeRuleBtnLoading = false
                this.dialogPostFeeVisible = false
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getInfo()
                this.$parent.getList()
              } else {
                this.postFeeRuleBtnLoading = false
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else if (this.type === 'edit') {
            // 编辑
            if (this.checked === 0) {
              this.$set(this.formdata, 'rule_detail', this.postFeeFormdata.rule_detail)
            } else {
              this.$set(this.formdata, 'freight_rule_config_type', this.postFeeFormdata.freight_rule_config_type)
              this.$set(this.formdata, 'logistics_price_rule_name', this.postFeeFormdata.logistics_price_rule_name)
            }
            UpdatePostFeeRule(this.formdata).then(res => {
              if (res.data.res_status_code === '0') {
                this.postFeeRuleBtnLoading = false
                this.dialogPostFeeVisible = false
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getInfo()
                this.$parent.getList()
              } else {
                this.postFeeRuleBtnLoading = false
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          }
        } else {
          return false
        }
      })
    },
    handleAddRow(index) {
      const row = {
        warehouse_no: ' ',
        first_weight_price: '',
        second_weight_price: ''
      }
      this.postFeeFormdata.rule_detail.splice(index, 0, row)
    },
    handleDeleteRow(row) {
      const index = this.postFeeFormdata.rule_detail.indexOf(row)
      if (index !== -1) {
        this.postFeeFormdata.rule_detail.splice(index, 1)
      }
    }
  }
}
</script>
