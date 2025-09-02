<template>
  <div class="">
    <CommonList ref="commonList" :table-height="tableHeight" module-prop="recon" doc-model-prop="CfgShopConfig">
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
        <el-form-item label="店铺名称" prop="shop_no">
          <el-select
            v-trim
            v-model="formdata.shop_no"
            filterable
            clearable
            placeholder="请选择店铺名称"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in shopAllList" :label="item.Value" :key="item.Key" :value="item.Key"/>
          </el-select>
        </el-form-item>
        <el-form-item label="发货仓库" prop="warehouse_no">
          <el-select
            v-trim
            v-model="formdata.warehouse_no"
            filterable
            clearable
            placeholder="请选择发货仓库"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in warehouseList" :label="item.Value" :key="item.Key" :value="item.Key"/>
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
import Log from '@/components/Log'
import { AddCfgShopConfig, GetAllShops, GetAllWarehouses } from '@/api/storeWarehouseLogisticsRelationship'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'StoreWarehouseRelationship',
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
      tableHeight: 0,
      formdata: {
        shop_no: '',
        warehouse_no: ''
      },
      title: '新增关系',
      loading: false,
      warehouseList: [],
      shopAllList: [],
      rules: {
        shop_no: [{
          required: true,
          message: '请选择店铺名称',
          trigger: 'change'
        }],
        warehouse_no: [{
          required: true,
          message: '请选择发货仓库',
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
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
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
          key: row.scopeRow.rec_id,
          table: 'oak_cfg_shop_warehouse',
          serviceCode: 'doc'
        }
      }
    },
    handleAdd() {
      this.title = '新增关系'
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },
    handleEdit(row) {
      this.title = '修改关系'
      this.formdata = { ...row.scopeRow }
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    async getInfo() {
      // 获取店铺下拉数据源
      GetAllShops().then(res => {
        if (+res.data.res_status_code === 0) {
          this.shopAllList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      // 获取发货仓库下拉数据源
      GetAllWarehouses().then(res => {
        if (+res.data.res_status_code === 0) {
          this.warehouseList = res.data.res_content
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
          this.loading = true
          AddCfgShopConfig(this.formdata).then(res => {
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

    /**
     * @description: 导出
     * @return {*}
     */
    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>

