<!--
 * @Author: etong
 * @Date: 2021-06-07 11:25:56
 * @LastEditTime: 2021-06-10 18:13:03
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\customersManagement\components\mergeMerchant.vue
 * Think first, Program later
-->
<template>
  <div>
    <!-- 新增主体弹窗 -->
    <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="180px" class="demo-ruleForm">
      <el-row :gutter="10" type="flex" align="middle">
        <el-col :span="12">
          <el-table
            :data="mainMerchantList"
            border
            stripe
            class="tableStyle2"
            style="width: 100%">
            <el-table-column
              prop="customer_no_q"
              label="源客商编码"
              width="100"/>
            <el-table-column
              prop="customer_name_q"
              label="源客商名称"
            />
          </el-table>
        </el-col>
        <el-col :span="4">
          <svg-icon class-name="merge-icon" icon-class="merge" />
        </el-col>
        <el-col :span="8" class="main-merchant">
          <el-form-item prop="selectedNo">
            <el-select v-trim v-model="formdata.selectedNo" placeholder="请选择目的客商" style="width: 100%;">
              <el-option v-for="item in mainMerchantList" :key="item.customer_no_q" :label="item.customer_name_q" :value="item.customer_no_q"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer" class="dialog-footer text-right">
      <el-button @click="handleClose">关闭</el-button>
      <el-button :loading="saveLoading" type="primary" @click="submitApply('ruleForm')">保存</el-button>
    </div>
  </div>
</template>

<script>
import {
  RequestMergeCustomer
} from '@/api/customersManagement'

export default {
  name: 'MergeMerchant',
  components: {
  },
  directives: {
  },
  props: {
    // 编辑 还是新增
    type: {
      type: [String, Number],
      default: 'create'
    },
    // 客商数据组
    mergeMerchantArray: {
      type: Array,
      default: () => []
    },
    // 是否显示客商弹框
    mergeMerchantDialogFormVisible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      formdata: {
        selectedNo: '',
        list: []
      },
      rules: {
        selectedNo: [
          {
            required: true,
            message: '请选择主客商',
            trigger: 'change'
          }
        ]
      },
      data: [],
      mainMerchantList: [],
      saveLoading: false
    }
  },
  computed: {},
  watch: {
    mergeMerchantArray: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.mainMerchantList = newVal.map(item => {
            return {
              customer_name_q: item.name,
              customer_no_q: item.nc_customer_no
            }
          })
          // this.formdata = Object.assign( {}, newVal );
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {

  },
  mounted() {

  },
  destroyed() {},
  methods: {
    /**
         * @description: 提交
         * @param {*}
         * @return {*}
         */
    submitApply() {
      this.$confirm('此操作将永久合并，请谨慎操作!', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '关闭',
        type: 'warning'
      }).then(() => {
        this.$refs['ruleForm'].validate(valid => {
          if (valid) {
            this.saveLoading = true
            let list = [...this.mainMerchantList]
            this.$set(this.formdata, 'list', list)
            RequestMergeCustomer(this.formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '合并成功'
                })
                list = []
                this.handleClose()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
              this.saveLoading = false
            })
          } else {
            return false
          }
        })
      }).catch(() => {})
    },
    /**
         * @description: 取消
         * @param {*}
         * @return {*}
         */
    handleClose() {
      this.$emit('handleCloseMergeMerchant')
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    .recombination .recombination_body {
        .main-merchant {
            /deep/ .el-form-item {
                margin-bottom: 0;
                .el-form-item__content {
                    margin-left: 0!important;
                }
            }

        }

    }
    /deep/ .merge-icon {
                width: 100%;
                height: 100px;
    }
</style>
