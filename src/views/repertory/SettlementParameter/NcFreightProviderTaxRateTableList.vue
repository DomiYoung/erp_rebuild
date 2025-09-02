<template>
  <div class="">
    <CommonList ref="commonList" :offset-y="80" module-prop="nc" doc-model-prop="NcFreightProviderTaxRate">
      <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item " type="primary" @click="handleAddTaxPoint()" >+新增税点</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleEdit(slotProps)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelOpr(slotProps)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" :title="title" width="500px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="物流供应商" prop="provider_code">
          <el-select v-trim v-model="formdata.provider_code" filterable :disabled='editEable' placeholder="请选择物流供应商" style="width: 250px;">
            <el-option v-for="item in provideList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="主体公司" prop="receive_company_code">
          <el-select v-trim v-model="formdata.receive_company_code" filterable placeholder="请选择主体公司" style="width: 250px;">
            <el-option v-for="item in ProvidercompanyList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="结算税率" prop="tax_ratePage">
          <el-input v-trim v-model="formdata.tax_ratePage" style="width: 250px;" placeholder="请输入税率">
            <template slot="append">%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="有效期" prop="effective_date">
          <el-date-picker
            v-trim v-model="formdata.effective_date"
            type="daterange"
            unlink-panels
            value-format="yyyy-MM-dd"
            range-separator="-"
            style="width: 250px;"
            start-placeholder="有效时间开始"
            end-placeholder="有效时间截止"/>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import CommonApis from '@/api/commonPage/common.js'
import Apis from '@/api/commonPage/commonForm'
import {
  // GetProvideList, // 物流供应商
  GetProvideIdList,
  GetProvidercompany // 主体公司
} from '@/api/repertory/NcFreightProviderTableList'

export default {
  name: 'StockInOrder',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {},
      loading: false,
      title: '新增税率',
      editEable:false,
      provideList: [], // 物流供应商
      ProvidercompanyList: [], // 主体公司
      rules: {
        provider_code: [{ required: true, message: '请选择物流供应商', trigger: 'change' }],
        receive_company_code: [{ required: true, message: '请选择主体公司', trigger: 'change' }],
        tax_ratePage: [{ required: true, message: '请输入税点', trigger: 'change' },
          {
            pattern: /^(\d{0,4})(\.(\d{0,2}))?$/g,
            max: 8,
            message: '请输入正确的税率',
            trigger: 'blur'
          }],
        effective_date: [{ required: true, message: '请选择有效期', trigger: 'change' }]
      }

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.dropDownData()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    deepClone,
    // handleAddSupplier() {
    //   this.editEable = false
    //   this.dialogVisible = true
    //   this.title = '新增税率'
    //   this.$nextTick(() => {
    //     this.formdata = {}
    //     this.$refs['formdata'].resetFields()
    //   })
    // },
    handleEdit(row) {
      this.title = '编辑税率'
      this.editEable = true
      this.formdata = deepClone(row.scopeRow)
      // var effective_date = []
      // effective_date.push(this.formdata.effective_from_date)
      // effective_date.push(this.formdata.effective_to_date)
      // 时间组件绑定日期的时候回显失效
      this.$set(this.formdata, 'effective_date', [
        row.scopeRow.effective_from_date,
        row.scopeRow.effective_to_date
      ])
      // this.formdata.effective_date = effective_date
      // this.formdata.tax_ratePage = deepClone(row.scopeRow).tax_rate * 100
      this.$set(this.formdata, 'tax_ratePage', (this.formdata.tax_rate * 100).toFixed(2))
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },
    handleAddTaxPoint() {
      this.dialogVisible = true
      this.editEable = false
      this.title = '新增税率'
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },
    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          let formData = null
          this.formdata.effective_from_date = this.formdata.effective_date[0] + ' 00:00:00'
          this.formdata.effective_to_date = this.formdata.effective_date[1]+ ' 23:59:59'
          this.formdata.tax_rate = this.formdata.tax_ratePage / 100
          formData = {
            'DocModel': 'NcFreightProviderTaxRate',
            'FormData': JSON.stringify({ ...this.formdata })
          }
          // 若其他参数为空则不传递
          const params = {
            module: 'nc',
            params: { ...formData }
          }
          this.loading = true
          Apis['SaveDocument']({ ...params }).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogVisible = false
              this.$refs['commonList'].handleFilter()
            } else if (+res.data.res_status_code === 99099) {
              console.log('回调失败')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },
    /**
     * @description: 单据删除 _query 外部传递的删除参数对象
     * @param {*}
     * @return {*}
     */
    handleDelOpr(row) {
      const query = {}
      query['docModel'] = 'NcFreightProviderTaxRate'
      query['id'] = row.scopeRow.id
      const params = {
        module: 'nc',
        params: { ...query }
      }
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CommonApis.DeleteDocumentById({
              ...params
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.$refs['commonList'].handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },
    dropDownData() {
      // 物流供应商
      GetProvideIdList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.provideList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 主体公司
      GetProvidercompany().then((response) => {
        if (response.data.res_status_code === '0') {
          this.ProvidercompanyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 是否含税
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.padding-10-container.app-container{
  background-color:#fff
}

</style>
