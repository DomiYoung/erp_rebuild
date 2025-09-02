<template>
  <div class="">
    <CommonList ref="commonList" :summary-method="summaryMethod" module-prop="nc" doc-model-prop="PettyCash" @handleGetListCb="handleGetListCb">
      <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item " type="primary" @click="handleInportPetterCashApply()">导入申请</el-button>
        <el-button v-waves class="filter-item " type="primary" @click="handleInportPetterCashWriteOff()">导入核销</el-button>
        <el-button v-waves class="filter-item " type="primary" @click="handleExport()">导 出</el-button>
      </template>

      <template slot="listContentSlot">
        <Specific :specific-field-result = "specificFieldResult"/>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-check" loading @click.native="handleOpenDetail(slotProps)">
          <span>查看核销明细</span>
        </el-dropdown-item>
      </template>
    </CommonList>

    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" :title="dialogTitle" width="500px">
      <el-form ref="formdata" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window" class="notice_color">
          <i class="el-icon-document" ></i>下载模板</a>
        </el-form-item>
        <el-form-item :label="dialogTitle" >
          <UploadFileV1
            id="logo"
            :files="formdata.file_list"
            :accepted-files="'.xlsx,.xls'"
            :version="2"
            :max-files="1"
            class-name1="NC"
            class-name2="PettyCash"
            @changeFileList="changeFileList"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitFile()">导入</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="核销明细" width="1000px">
      <el-form ref="importForm" :model="importForm" label-position="right" label-width="120px" inline>
        <el-form-item label-width="80px" label="员工">
          <el-input v-trim v-model="importForm.staff" placeholder="员工" disabled style="width:180px"/>
        </el-form-item>
        <el-form-item label-width="80px" label="申请金额">
          <el-input v-trim v-model="importForm.apply_amount" disabled placeholder="申请金额" style="width:180px"/>
        </el-form-item>
      </el-form>
      <CommonTable
        :list="list"
        :list-loading="listLoading"
        :total="total"
        field-conf-method="PettyCash.petty_cash_write_off_detail_tbl.GetPageList"
        height="50vh"
        @refresh="getList"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Specific from '@/views/toolBox/components/Specific'
import waves from '@/directive/waves' // Waves directive
import UploadFileV1 from '@/components/UploadFileV1'
import { addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'

import {
  ImportPettyCashApply, // 导入申请
  ImportPettyCashWriteOff, // 导入核销
  GetPettyCashSummary, // 备用金汇总
  GetPettyCashDetail // 备用金明细
} from '@/api/finance'

export default {
  name: 'DFBillReconApplyOrder',
  components: {
    CommonList,
    UploadFileV1,
    Specific,
    CommonTable

  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      specificFieldResult: [],
      formdata: {},
      dialogUploadVisible: false,
      applyType: 1, // 1 导入申请  2 导入核销
      dialogTitle: '导入申请',
      importForm: {
        staff: '',
        apply_amount: ''
      },
      visible: false,
      list: [],
      total: 0,
      listLoading: false, // 加载loading
      exampleFile: '',
      loading: false

    }
  },
  computed: {

  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // this.getInfo()
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    addClac,
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['apply_amount'] = data.map(item => Number(item['apply_amount']))
      values['written_off_amount'] = data.map(item => Number(item['written_off_amount']))
      values['unfinish_amount'] = data.map(item => Number(item['unfinish_amount']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计'
          return
        }
        switch (column.property) {
          case 'apply_amount':
            sums[index] = this.sum(values['apply_amount'])
            break
          case 'written_off_amount':
            sums[index] = this.sum(values['written_off_amount'])
            break
          case 'unfinish_amount':
            sums[index] = this.sum(values['unfinish_amount'])
            break
          default:
            break
        }
      })

      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },

    /**
     * @description: 导入申请
     * @param {type}
     * @return {type}
     */
    handleInportPetterCashApply() {
      this.dialogTitle = '导入申请'
      this.applyType = 1
      this.exampleFile = process.env.BASE_CDN_API + '/erpapi/Uploads/20220119/备用金导入模板_bf3131b0-6ab4-4eae-b511-5c43ba953fcb.xlsx'
      this.dialogUploadVisible = true
      this.formdata.file_list = []
    },

    changeFileList(arr) {
      this.$set(this.formdata, 'file_list', arr)
    },
    submitFile() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          if (this.formdata.file_list.length === 0) {
            this.$message.error('请先上传文件')
            return false
          }
          this.loading = true
          const params = {
            file_url: this.formdata.file_list[0].file_url,
            file_id: this.formdata.file_list[0].file_id
          }
          var Apis = ''
          if (this.applyType === 1) {
            Apis = ImportPettyCashApply
          } else {
            Apis = ImportPettyCashWriteOff
          }
          Apis(params).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogUploadVisible = false
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
            .catch(res => {
            })
        }
      })
    },

    /**
     * @description: 导入核销
     * @param {type}
     * @return {type}
     */

    handleInportPetterCashWriteOff() {
      this.dialogTitle = '导入核销'
      this.applyType = 2
      this.exampleFile = process.env.BASE_CDN_API + '/erpapi/Uploads/20220119/备用金核销模板_dea016e1-b575-4013-901d-9cc8704bdefc.xlsx'
      this.dialogUploadVisible = true
      this.formdata.file_list = []
    },

    /**
     * @description: 备用金汇总
     * @param {type}
     * @return {type}
     */

    handleGetListCb() {
      this.GetPettyCashSummary()
    },

    GetPettyCashSummary() {
      GetPettyCashSummary().then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.specificFieldResult = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 备用金明细
     * @param {type}
     * @return {type}
     */

    handleOpenDetail(row) {
      // this.rowObject = row.scopeRow
      this.visible = true
      this.getList(row)
    },
    /**
     * @description: 获取备用金明细数据
     * @param {*} id
     * @param {*}
     * @return {*}
     */
    getList(row) {
      GetPettyCashDetail({ id: row.scopeRow.id }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          const { details, apply_amount, staff } = response.data.res_content
          this.list = details
          this.importForm.apply_amount = apply_amount
          this.importForm.staff = staff
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 导出
     * @param {*} id
     * @param {*}
     * @return {*}
     */

    handleExport() {
      this.$refs['commonList'].handleExport()
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.notice_color{
  color: #85a7f0;

}
</style>
