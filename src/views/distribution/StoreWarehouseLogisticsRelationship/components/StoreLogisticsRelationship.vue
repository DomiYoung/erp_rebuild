<template>
  <div class="">
    <CommonList ref="commonList" :offset-y="80" :table-height="tableHeight" module-prop="recon" doc-model-prop="CfgLogisticsShopConfig">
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
        <el-form-item label="物流信息" prop="logistics_code">
          <el-select
            v-trim
            v-model="formdata.logistics_code"
            :remote-method="remoteMethod"
            filterable
            clearable
            placeholder="请选择物流信息"
            style="width: 200px;"
            remote
            class="filter-item">
            <el-option v-for="item in LogisticsAllList" :label="item.strKey" :key="item.strValue" :value="item.strValue"/>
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
import { AddCfgLogisticsShopConfig, GetAllShops, GetAllLogistics } from '@/api/storeWarehouseLogisticsRelationship'
import { deepClone } from '@/utils/index'
import { EexcuteDataSource } from '@/api/system'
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
      tableHeight: 0,
      isCustom: true,
      dialogUploadVisible: false,
      formdata: {
        shop_no: '',
        logistics_code: ''
      },
      title: '新建关系',
      shopAllList: [],
      LogisticsAllList: [],
      loading: false,
      rules: {
        logistics_code: [{
          required: true,
          message: '请选择物流信息',
          trigger: 'change'
        }],
        shop_no: [{
          required: true,
          message: '请选择店铺名称',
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
  destroyed() {},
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
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonList.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 80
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

      // 获取所有物流信息
      // GetAllLogistics().then(res => {
      //   if (+res.data.res_status_code === 0) {
      //     this.LogisticsAllList = res.data.res_content
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: res.data.res_message
      //     })
      //   }
      // })
    },
    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    },

    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          AddCfgLogisticsShopConfig(this.formdata).then(res => {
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
      this.title = '新建关系'
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },

    handleEdit(row) {
      this.dialogUploadVisible = true
      this.title = '修改关系'
      this.formdata = deepClone(row.scopeRow)
      const { logistics_name, logistics_code } = row.scopeRow
      const logistics = {
        strKey: logistics_name,
        strValue: logistics_code
      }
      this.LogisticsAllList = []
      this.LogisticsAllList.push(logistics)
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.rec_id,
          table: 'oak_cfg_logistics_shop',
          serviceCode: 'doc'
        }
      }
    },
    remoteMethod(query) {
      if (query !== '') {
        EexcuteDataSource({
          data_source_code: 'GetAllLogistics',
          keyword_value: query
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.LogisticsAllList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
