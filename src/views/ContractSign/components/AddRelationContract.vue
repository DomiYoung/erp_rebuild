<template>
  <div>
    <!-- 关系弹窗 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleRelation"
      :append-to-body="true"
      title="关联主合同"
      width="1000px;">
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-width="100px">
        <el-form-item label="关联类型" prop="contract_relation_type">
          <el-select v-model="ruleForm.contract_relation_type" class="w100" clearable placeholder="请选择关联类型">
            <el-option v-for="item in contract_relation_type" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="主合同编号" prop="master_contract_no">
          <el-input v-model="ruleForm.master_contract_no" class="w100" clearable/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRelation = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  SaveContractRelation // 保存数据
} from '@/api/contractSign'
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'AddRelationContract',
  components: {

  },
  directives: {
    waves
  },
  props: {
    activeTableRow: {
      type: Object,
      required: true
    } // 编辑回传数据

  },
  data() {
    return {
      dialogVisibleRelation: false,
      listLoading: false,
      ruleForm: {},
      contract_relation_type: [],
      rules: {
        contract_relation_type: [
          { required: true, message: '请选择关联类型', trigger: 'blur' }
        ],
        master_contract_no: [
          { required: true, message: '请填写主合同编号', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    this.getinfo()
  },
  methods: {
    getinfo() {
      GetBaseData({
        codetypes: 'contract_relation_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.contract_relation_type = response.data.res_content.contract_relation_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 打开对应关系
    open() {
      this.dialogVisibleRelation = true
      this.$refs['ruleForm'].resetFields()
    },
    handleSave() {
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return
        SaveContractRelation({
          contract_no: this.activeTableRow.contract_no,
          ...this.ruleForm
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.dialogVisibleRelation = false
            // 通知父组件，刷新页面
            this.$emit('handleFilter')
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    }

  }
}

</script>
