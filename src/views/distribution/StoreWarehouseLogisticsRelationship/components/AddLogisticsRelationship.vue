<template>
  <div>
    <CommonList ref="commonList" :offset-y="80" :table-height="tableHeight" module-prop="recon" doc-model-prop="CfgLogisticsConfig">
      <template slot="listTopRightOprSlots">
        <el-button v-waves type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleAdd()" >新增</el-button>
        <el-button v-waves class="filter-item " @click="handleExport()" >导出</el-button>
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
        <el-form-item label="旺店通物流编号" prop="logistics_no">
          <el-input v-trim v-model="formdata.logistics_no" placeholder="请输入旺店通物流编号" clearable filterable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="物流信息" prop="logistics_name">
          <el-input
            v-trim
            v-model="formdata.logistics_name"
            placeholder="请输入物流信息"
            clearable
            filterable
            style="width: 200px;" />
        </el-form-item>
        <el-form-item label="邮寄类型" prop="pay_type">
          <el-select
            v-model="formdata.pay_type"
            filterable
            clearable
            placeholder="请选择邮寄类型"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in payTypeList" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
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
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import Log from '@/components/Log'
import { GetBaseDataByCodetype } from '@/api/common'
import { AddCfgLogisticsConfig, GetAllLogistics } from '@/api/storeWarehouseLogisticsRelationship'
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
    height: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      logData: {},
      isCustom: true,
      dialogUploadVisible: false,
      formdata: {
        logistics_no: '',
        logistics_code: '',
        pay_type: ''
      },
      tableHeight: 0,
      title: '新增物流信息',
      loading: false,
      LogisticsAllList: [],
      payTypeList: [],
      rules: {
        logistics_no: [{
          required: true,
          message: '请填写旺店通物流编号',
          trigger: 'blur'
        }],
        logistics_name: [{
          required: true,
          message: '请填写物流名称',
          trigger: 'blur'
        }],
        pay_type: [{
          required: true,
          message: '请选择邮寄类型',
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

  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    checkPermissionByMeta,

    // // 方法
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonList.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 80
    },

    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'oak_cfg_logistics',
          serviceCode: 'doc'
        }
      }
    },
    handleAdd() {
      this.title = '新增物流信息'
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },
    handleEdit(row) {
      this.title = '修改物流信息'
      this.formdata = deepClone(row.scopeRow)
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    async getInfo() {
      await this.handleGetBaseDataByCodetype('logistics_pay_type', 'payTypeList')
      // 获取所有物流信息
      GetAllLogistics().then(res => {
        if (+res.data.res_status_code === 0) {
          this.LogisticsAllList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description:导出
     * @return {*}
     */
    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    },

    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          AddCfgLogisticsConfig(this.formdata).then(res => {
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
