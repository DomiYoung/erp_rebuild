<template>
  <div class="">
    <CommonList ref="commonList" :offset-y="80" module-prop="nc" doc-model-prop="NcFreightProvider">
      <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item " type="primary" @click="handleAddSupplier()" >+新增供应商</el-button>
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
          <el-select v-trim v-model="formdata.provider_code" filterable placeholder="请选择物流供应商" style="width: 250px;">
            <el-option v-for="item in provideList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="主体公司" prop="receive_company_code">
          <el-select v-trim v-model="formdata.receive_company_code" filterable placeholder="请选择主体公司" style="width: 250px;">
            <el-option v-for="item in ProvidercompanyList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <div style="display:flex">
          <el-form-item label="NC仓库项目" prop="warehouse_project_code">
            <el-input v-trim v-model="formdata.warehouse_project_code" style="width:80px" placeholder="编码"/>
          </el-form-item>
          <el-form-item prop="warehouse_project_name" label-width="10px">
            <el-input v-trim v-model="formdata.warehouse_project_name" style="width:160px" placeholder="名称"/>
          </el-form-item>
        </div>
        <el-form-item label="检索类型" prop="warehouseorshop">
          <el-select v-trim v-model="formdata.warehouseorshop" clearable filterable placeholder="请选择检索类型" style="width: 250px;">
            <el-option v-for="item in warehouseorshopList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="formdata.warehouseorshop ==='warehouse'" label="物流承运商" prop="logistics_name">
          <el-select v-trim v-model="formdata.logistics_name" clearable filterable placeholder="请选择检索类型" style="width: 250px;">
            <el-option v-for="item in LogisticsList" :key="item.value" :label="item.describe" :value="item.describe"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="formdata.warehouseorshop==='cangku'||formdata.warehouseorshop ==='warehouse'" label="始发仓库" prop="warehouse_no">
          <el-select v-trim v-model="formdata.warehouse_no" clearable filterable placeholder="请选择检索类型" style="width: 250px;">
            <el-option v-for="item in WarehouseList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="formdata.warehouseorshop==='shop'" label="店铺" prop="shop_no">
          <el-select v-trim v-model="formdata.shop_no" clearable filterable placeholder="请选择店铺" style="width: 250px;">
            <el-option v-for="item in shopList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="是否含税" prop="has_tax">
          <el-select v-trim v-model="formdata.has_tax" filterable placeholder="是否含税" style="width: 250px;">
            <el-option v-for="item in freightTaxList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="有效期" prop="effective_date">
          <el-date-picker
            v-trim
            v-model="formdata.effective_date"
            type="daterange"
            unlink-panels
            value-format="yyyy-MM-dd"
            range-separator="-"
            style="width: 250px;"
            start-placeholder="有效时间开始"
            end-placeholder="有效时间截止"/>
        </el-form-item>
        <el-form-item label="主体按照门店" prop="other_company_rule">
          <el-select
            v-trim
            v-model="formdata.other_company_rule"
            filterable
            placeholder="请选择"
            style="width: 250px;">
            <el-option
              v-for="item in freightTaxList"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="主体规则开始日期" prop="rule_apply_begin_time">
          <el-date-picker
            v-trim
            v-model="formdata.rule_apply_begin_time"
            type="date"
            unlink-panels
            value-format="yyyy-MM-dd"
            range-separator="-"
            style="width: 250px;"
          />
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
// import { GetAccountList } from '@/api/account'
import { deepClone } from '@/utils/index'
import CommonApis from '@/api/commonPage/common.js'
import { GetBaseDataByCodetype, GetBaseDataByCodetypeInt } from '@/api/common'
import Apis from '@/api/commonPage/commonForm'
import {
  GetShopList,
  GetWarehouseList,
  GetLogisticsList, // 物流承运商
  // GetProvideList, // 物流供应商
  GetProvidercompany, // 主体公司
  GetProvideIdList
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
      formdata: {
        logistics_name: '',
        shop_no: '',
        warehouse_no: '',
        effective_date: []
      },
      loading: false,
      shopList: [],
      LogisticsList: [],
      WarehouseList: [],
      provideList: [], // 物流供应商
      freightTaxList: [], // 是否含税
      warehouseorshopList: [], // 检索类型
      ProvidercompanyList: [], // 主体公司
      title: '新增物流供应商',
      rules: {
        provider_code: [{ required: true, message: '请选择物流供应商', trigger: 'change' }],
        receive_company_code: [{ required: true, message: '请选择主体公司', trigger: 'change' }],
        warehouse_project_code: [{ required: true, message: '请选择NC仓库项目', trigger: 'change' }],
        warehouse_project_name: [{ required: true, message: '请选择NC仓库项目名称', trigger: 'change' }],
        warehouseorshop: [{ required: true, message: '请选择检索类型', trigger: 'change' }],
        logistics_name: [{ required: true, message: '请选择物流承运商', trigger: 'change' }],
        warehouse_no: [{ required: true, message: '请选择始发仓库', trigger: 'change' }],
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }],
        has_tax: [{ required: true, message: '请选择是否含税', trigger: 'change' }],
        effective_date: [{ required: true, message: '请选择有效期', trigger: 'change' }],
        other_company_rule: [{ required: true, message: '请选择', trigger: 'change' }]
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
    handleAddSupplier() {
      this.dialogVisible = true
      this.title = '新增物流供应商'
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },
    handleEdit(row) {
      this.title = '编辑物流供应商'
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
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },
    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          let formData = null
          this.formdata.effective_from_date = this.formdata.effective_date[0] + ' 00:00:00'
          this.formdata.effective_to_date = this.formdata.effective_date[1] + ' 23:59:59'
          if (this.formdata.warehouseorshop === 'shop') {
            // 如果检索类型是店铺，物流承运商和始发仓库为空
            this.formdata.logistics_name = ''
            this.formdata.warehouse_no = ''
          } else if (this.formdata.warehouseorshop === 'warehouse') {
            // 如果检索类型是仓库物流，店铺为空
            this.formdata.shop_no = ''
          } else if (this.formdata.warehouseorshop === 'cangku') {
            // 如果检索类型是仓库，店铺和物流承运商为空
            this.formdata.shop_no = ''
            this.formdata.logistics_name = ''
          }
          console.log(this.formdata)
          formData = {
            'DocModel': 'NcFreightProvider',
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
      query['docModel'] = 'NcFreightProvider'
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
      // 店铺
      GetShopList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 仓库
      GetWarehouseList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.WarehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 物流承运商
      GetLogisticsList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.LogisticsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
      GetBaseDataByCodetypeInt({ codetype: 'nc_freight_has_tax' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.freightTaxList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 检索类型
      GetBaseDataByCodetype({ codetype: 'nc_freight_warehouseorshop' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.warehouseorshopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
