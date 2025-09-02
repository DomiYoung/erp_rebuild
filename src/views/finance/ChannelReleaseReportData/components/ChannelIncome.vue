<template>
  <div class="">
    该页面正在开发中...  敬请期待！
    <!-- <CommonList ref="commonList" :offset-y="80" module-prop="recon" doc-model-prop="LogisticsCarrierManagement">
      <template slot="listTopRightOprSlots">
        <el-button v-waves type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleAdd()" >新增</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleEdit(slotProps)">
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
        <el-form-item label="承运商" prop="logistics_name">
          <el-input v-trim v-model="formdata.logistics_name" placeholder="请输入承运商" clearable filterable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="承运商" prop="logistics_type">
          <el-select
            v-trim
            v-model="formdata.logistics_type"
            filterable
            clearable
            placeholder="请选择承运商"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in logisticsCarrierList" :label="item.name" :key="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog> -->

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { GetBaseDataByCodetype } from '@/api/common'
import Apis from '@/api/commonPage/commonForm'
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
        logistics_type: '',
        logistics_name: ''
      },
      title: '新增承运商管理',
      loading: false,
      logisticsCarrierList: [],
      rules: {
        logistics_name: [{
          required: true,
          message: '请选择承运商',
          trigger: 'change'
        }],
        logistics_type: [{
          required: true,
          message: '请选择承运商类型',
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
    this.getInfo()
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
    testClick() {
      this.$refs.uploadTemplateDetail.handleOpen()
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
          table: 'logistics_carrier_management_tbl',
          serviceCode: 'doc'
        }
      }
    },
    handleAdd() {
      this.title = '新增承运商管理'
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },
    handleEdit(row) {
      this.title = '修改承运商类型'
      this.formdata = row.scopeRow
      // this.formdata.id = row.scopeRow.id
      // this.formdata.logistics_type = row.scopeRow.logistics_type
      // this.formdata.logistics_name = row.scopeRow.logistics_name
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    async getInfo() {
      await this.handleGetBaseDataByCodetype('oak_logistics_type', 'logisticsCarrierList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
          console.log('logisticsCarrierList', this.logisticsCarrierList)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          let formData = null
          formData = {
            'DocModel': 'LogisticsCarrierManagement',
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
