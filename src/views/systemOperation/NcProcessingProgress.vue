
<template>
  <div class="">
    <!-- NC处理进度 -->
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="NcProcessList" @rightMenuOperation="rightMenuOperation">
      <template slot="multipleListTopBtns">
        <el-button v-waves type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleSign">标记</el-button>
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-refresh" @click.native="handleRefresh(activeTableRow)">
          <span>刷新</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" title="选择标记" width="400px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="80px">
        <el-form-item label="标记" prop="add_conditions">
          <el-select
            v-trim v-model="formdata.add_conditions"
            filterable
            clearable
            placeholder="请选择标记"
            class="w100">
            <el-option v-for="item in ncProcessListAddcondition" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import {
  SetSignAndRefreshData,
  RefreshProcessDataById
} from '@/api/systemOperation'
export default {
  name: 'NcProcessingProgress',
  directives: {
    waves
  },
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      dialogFormVisible: false,
      formdata: {
        add_conditions: ''
      },
      rules: {
        // add_conditions: [{
        //   required: true,
        //   message: '请选择标记',
        //   trigger: 'change'
        // }]
      },
      loading: false,
      ncProcessListAddcondition: [],
      multipleSelection: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      await this.handleGetBaseDataByCodetype('nc_process_list_addcondition', 'ncProcessListAddcondition')
    },
    async handleGetBaseDataByCodetype(codetype, arr) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (+res.data.res_status_code === 0) {
          this[arr] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$refs.commonList && this.$refs.commonList.handleOpenDetail(row)
    },
    // 标记
    handleSign() {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs.formdata.resetFields()
      })
    },
    // 刷新
    handleRefresh(row) {
      RefreshProcessDataById({ id: row.id }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '刷新成功'
          })
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleSubmit() {
      const formInstance = this.$refs['commonList']
      this.multipleSelection = formInstance.multipleData
      const ids = this.multipleSelection.length > 1 ? this.multipleSelection.map(item => item.id).join(',') : String(this.multipleSelection[0].id)
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          this.loading = true
          SetSignAndRefreshData({ ids: ids, add_conditions: this.formdata.add_conditions }).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.loading = false
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
          this.loading = false
        } else {
          return false
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
