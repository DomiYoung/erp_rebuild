<template>
  <div class="">
    <CommonList ref="commonList" :offset-y="80" module-prop="recon" doc-model-prop="LogisticsInfoConfig">
      <template slot="listTopRightOprSlots">
        <el-button v-waves type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleAdd()" >新增</el-button>
        <el-button v-waves class="filter-item " @click="handleExport()" >导出</el-button>
      </template>
      <template slot="multipleListTopBtns">
        <el-button v-waves class="filter-item " @click="handleBatch()" >批量禁用/启用</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.deleted === 0" size="mini" icon="el-icon-edit" loading @click.native="handleEdit(slotProps)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(slotProps)">
          <Log
            :is-custom="isCustom"
            :is-low-code-tablelist="isCustom"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志" />
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" :title="title" width="500px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="旺店通物流编号" prop="logistics_code">
          <el-input v-trim v-model="formdata.logistics_code" :disabled="disabled" placeholder="请选择旺店通物流编号" clearable filterable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="旺店通物流名称" prop="wdt_logistics_name">
          <el-input v-trim v-model="formdata.wdt_logistics_name" placeholder="请选择旺店通物流名称" clearable filterable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse_no">
          <el-select
            v-trim v-model="formdata.warehouse_no"
            filterable
            clearable
            placeholder="请选择仓库"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in warehouseList" :label="item.warehouse_name" :key="item.warehouse_no" :value="item.warehouse_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="承运商" prop="logistics_value">
          <el-select
            v-trim v-model="formdata.logistics_value"
            filterable
            clearable
            placeholder="请选择承运商"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in logisticsCarrierList" :label="item.logistics_name_type" :key="item.logistics_value" :value="item.logistics_value"/>
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="承运商" prop="logisticsParams">
          <el-select
            v-trim v-model="formdata.logisticsParams"
            filterable
            clearable
            placeholder="请选择结算承运商"
            style="width: 200px;"
            class="filter-item"
            @change="changeLogisticsParams()">
            <el-option v-for="item in logisticsCarrierList" :key="item.logistics_value" :label="item.logistics_name_type" :value="item.logistics_value"/>
          </el-select>
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'

import {
  GetWarehouseList,
  GetAllLogisticsCarrierInfo,
  BatchEnableDisable
} from '@/api/repertory/FreightApprovalTableList'
import { deepClone } from '@/utils/index'

import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'LogisticsInfoConfig',
  components: {
    CommonList,
    Log

  },
  directives: {
    waves
  },
  props: {

  },
  data() {
    return {
      logData: {},
      isCustom: true,
      dialogUploadVisible: false,
      formdata: {
        logistics_code: '',
        wdt_logistics_name: '',
        warehouse_no: '',
        logistics_value: ''
        // logistics_carrier_management_id: '',
        // logisticsParams: '',
        // logistics_name: '',
        // logistics_type: ''
      },
      title: '新增物流配置',
      disabled: false,
      warehouseList: [],
      logisticsCarrierList: [],
      loading: false,
      rules: {
        logistics_code: [{
          required: true,
          message: '请选择旺店通物流编号',
          trigger: 'blur'
        }],
        wdt_logistics_name: [{
          required: true,
          message: '请选择旺店通物流名称',
          trigger: 'blur'
        }],

        warehouse_no: [{
          required: true,
          message: '请选择仓库',
          trigger: 'change'
        }],

        logistics_value: [{
          required: true,
          message: '请选择承运商',
          trigger: 'change'
        }]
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
    checkPermissionByMeta,
    // changeLogisticsParams() {
    //   console.log(this.formdata.logisticsParams)
    //   if (this.formdata.logisticsParams) {
    //     this.logisticsCarrierList.forEach(item => {
    //       if (item.logistics_value === this.formdata.logisticsParams) {
    //         this.$set(this.formdata, 'logistics_name', item.logistics_name)
    //         this.$set(this.formdata, 'logistics_type', item.logistics_type_value)
    //       }
    //     })
    //   } else {
    //     this.$set(this.formdata, 'logistics_name', '')
    //     this.$set(this.formdata, 'logistics_type', '')
    //   }
    // },
    dropDownData() {
      // 始发仓库
      GetWarehouseList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
          console.log('warehouseList', this.warehouseList)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetAllLogisticsCarrierInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.logisticsCarrierList = response.data.res_content
          console.log('logisticsCarrierList', this.logisticsCarrierList)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    },
    // 批量禁用启用

    handleBatch() {
      const formInstance = this.$refs['commonList']
      this.multipleSelection = formInstance.multipleData
      var currentItem = this.multipleSelection[this.multipleSelection.length - 1]
      var repeatIndex = this.multipleSelection.findIndex(m => m.deleted !== currentItem.deleted)
      console.log(repeatIndex >= 0, 111)
      if (repeatIndex >= 0) {
        return this.$message({
          type: 'error',
          message: '不同状态数据不可同时被选中',
          duration: '2000'
        })
      }
      const list_id = []
      this.multipleSelection.forEach(item => {
        list_id.push(item.id)
      })
      this.updateCancel(list_id)
    },
    // 批量
    updateCancel(list_id) {
      this.$confirm('确定批量禁用/启用吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // console.log(list_id)
          // const params = {
          //   list_id: list_id
          // }
          // console.log(params)
          console.log(list_id)

          BatchEnableDisable(list_id).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '确定批量禁用/启用成功'
              })
              this.$refs['commonList'].handleFilter()
              this.$refs['commonList'].multipleData = []
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          let formData = null
          formData = {
            'DocModel': 'LogisticsInfoConfig',
            'FormData': JSON.stringify({ ...this.formdata })
          }
          // 若其他参数为空则不传递
          const params = {
            module: 'recon',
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
              this.dialogUploadVisible = false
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

    handleAdd() {
      this.dialogUploadVisible = true
      this.disabled = false
      this.title = '新增物流配置'
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },

    handleEdit(row) {
      this.dialogUploadVisible = true
      this.title = '修改物流配置'
      this.disabled = true
      this.formdata = deepClone(row.scopeRow)
      // this.formdata.logisticsParams = row.scopeRow.logistics_value
      this.$nextTick(() => {
        // this.$set(this.formdata, 'id', row.scopeRow.id)
        // this.$set(this.formdata, 'logistics_code', row.scopeRow.logistics_code)
        // this.$set(this.formdata, 'wdt_logistics_name', row.scopeRow.wdt_logistics_name)
        // this.$set(this.formdata, 'logistics_name_type', row.scopeRow.warehouse_no)
        // this.$set(this.formdata, 'logistics_carrier_management_id', row.scopeRow.logistics_carrier_management_id)
        this.$refs['formdata'].clearValidate()
      })
    },

    submitApply() {
      // this.$refs['commonList'].handleFilter({
      //   // goods_name: '111'
      // })
    },

    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'logistics_name_mapping_tbl',
          serviceCode: 'doc'
        }
      }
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
