<template>
  <div class="">
    <CommonList ref="commonList" :select-init="selectInit" module-prop="nc" doc-model-prop="ZtcTransferIoCheck">
      <template slot="listTopRightOprSlots">
        <el-button v-waves round type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleGenerateData()">生成</el-button>
        <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" round icon="el-icon-download" @click="handleExport">导出</el-button>
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData" >
        <el-button v-waves class="filter-item " round @click="handleInventory(multipleData.scopeData)">存货处理</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handleOpenDetail(slotProps)">
          <span>查看明细</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="slotProps.scopeRow.adj_biz_no" size="mini" icon="el-icon-check" @click.native="handleOpenBusinessDetail(slotProps)" >
          <span>查看业务详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelOpr(slotProps.scopeRow)" >
          <span>移除</span>
        </el-dropdown-item>

      </template>
    </CommonList>

    <!-- 导入其他费用 -->
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" width="1200px">
      <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="货品明细" name="first">
          <div class="filter-container top_10 " >
            <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
              <div slot="searchHeader">
                <el-select
                  v-trim
                  v-model="listQuery.adj_type"
                  class="filter-item"
                  filterable
                  clearable
                  placeholder="请选择处理类型"
                  style="width: 130px"
                >
                  <el-option
                    v-for="item in adjTypeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>

                <el-input
                  v-trim
                  v-model="listQuery.oak_spec_no"
                  class="filter-item"
                  placeholder="货品编号"
                  clearable
                  filterable
                  style="width: 130px"
                  @keyup.enter.native="handleFilter"
                />
                <el-input
                  v-trim
                  v-model="listQuery.stockout_no"
                  class="filter-item"
                  placeholder="出库单号"
                  clearable
                  filterable
                  style="width: 200px"
                  @keyup.enter.native="handleFilter"
                />
                <el-input
                  v-trim
                  v-model="listQuery.stockin_no"
                  class="filter-item"
                  placeholder="入库单号"
                  clearable
                  filterable
                  style="width: 200px"
                  @keyup.enter.native="handleFilter"
                />
                <el-checkbox v-model="listQuery.has_gap" class="filter-item" >出入库不一致</el-checkbox>
              </div>
              <div slot="searchButton" class="searchButton">
                <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
              </div>
            </AdvancedSearch>
            <CommonTable
              :list="list"
              :list-query="listQuery"
              :field-conf="field_conf"
              :total="total"
              :list-loading="listLoading"
              style="padding-top: 10px"
              height="45vh"
              @refresh="getList"
            >
              <template slot="adj_type" slot-scope="scope">
                <span >{{ scope.row.adj_type_name }}</span>
              </template>

              <template slot="dispose_reason" slot-scope="scope">
                <span>{{ scope.row.dispose_reason }}</span>
              </template>

              <template slot="responsible_party" slot-scope="scope">
                <span>{{ scope.row.responsible_party }}</span>
              </template>

            </CommonTable>
          </div>
        </el-tab-pane>
        <el-tab-pane label="日志" name="second">
          <Log
            :id="logId"
            :in-dialog="false"
            :is-custom="isCustom"
            :is-low-code-tablelist="isCustom"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志" />

        </el-tab-pane>
      </el-tabs>

    </el-dialog>

    <!-- 添加生成数据的弹窗 -->
    <el-dialog
      title="生成数据"
      :visible.sync="generateDialogVisible"
      width="400px"
      :close-on-click-modal="false"
      :append-to-body="true" 
    >
      <el-form :model="generateForm" :rules="generateRules" ref="generateForm" label-width="100px">
        <el-form-item label="财务月份" prop="financialMonth">
          <el-date-picker
            v-model="generateForm.financialMonth"
            type="month"
            format="yyyy-MM"
            value-format="yyyy-MM"
            placeholder="请选择月份">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="generateDialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="generateLoading" class="filter-item primary-btn hasIcon-btn" @click="confirmGenerate">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import { GetBaseDataByCodetype } from '@/api/common'
import Apis from '@/api/commonPage/commonList.js'
import Log from '@/components/Log'
import {
  GenerateGapData
} from '@/api/ztcTransferIoCheck'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ZtcTransferIoCheckTableList',
  components: {
    CommonList,
    CommonTable,
    AdvancedSearch,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      visible: false,
      activeName: 'first',
      listQuery: {
        master_id: '',
        page_size: 50,
        page_no: 1
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      // ztcApprovalStatusList: [],
      adjTypeList: [],
      logData: {},
      isCustom: true,
      logId: null,
      generateDialogVisible: false,
      generateLoading: false,
      generateForm: {
        financialMonth: ''
      },
      generateRules: {
        financialMonth: [
          { required: true, message: '请选择财务月份', trigger: 'change' }
        ]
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
    /**
     * @description: 获取base表的下拉数据源
     * @param {*}
     * @return {*}
     */
    getInfo() {
      this.handleGetBaseDataByCodetype('adj_type', 'adjTypeList')
    },
    handleGetBaseDataByCodetype(codetype, obj) {
      GetBaseDataByCodetype({ codetype }).then(res => {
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
    checkPermissionByMeta,
    /**
     * @description: 查看详情 _path 跳转路径
     * @param {*} row
     * @return {*}
     */
    handleOpenDetail(slotProps) {
      console.log(slotProps)
      this.visible = true
      this.listQuery.master_id = slotProps.scopeRow.id
      this.getList()
      this.logId = slotProps.scopeRow.id
      this.handleOpenLog(this.logId)
    },

    /**
     * @description: 查看业务单据详情
     * @param {*} row
     * @return {*}
     */

    handleOpenBusinessDetail(slotProps) {
      const params = {
        DocModel: 'ZtcTransferInventoryDisposal',
        queryName: 'ZtcTransferInventoryDisposal',
        Query: {
          adj_biz_no: slotProps.scopeRow.adj_biz_no

        }
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          this.$router.push({
            path: '/nc/commonForm/ZtcTransferInventory/ZtcTransferInventoryDisposal',
            query: {
              id: res.data.res_content[0].id,
              t: +new Date(),
              parent_t: this.$route.query.t,
              type: 3, // 1 新增 2 修改 3 查看 4 复制
              backPath: '/nc/commonList/ZtcTransferInventory/ZtcTransferInventoryDisposal'
            }
          })
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 点击存货处理
     * @param {*}
     * @return {*}
     */
    handleInventory(multipleData) {
      console.log(multipleData)
      const WarehouseObject = multipleData[0]
      const fromWarehouseFlag = multipleData.every(item => {
        return item.from_warehouse_no === WarehouseObject.from_warehouse_no
      })
      const toWarehouseFlag = multipleData.every(item => {
        return item.to_warehouse_no === WarehouseObject.to_warehouse_no
      })
      if (!(fromWarehouseFlag && toWarehouseFlag)) {
        return this.$message({
          type: 'error',
          message: '只有源仓库和目标仓库一致的才可以同时勾选！',
          duration: '2000'
        })
      }
      const bussinessId = multipleData.length > 1 ? multipleData.map(item => item.id).join(',') : multipleData[0].id
      console.log(bussinessId)
      this.$router.push({
        path: '/nc/commonForm/warehouseManagement/ztcTransferIoCheckForm',
        query: {
          // ...goToDetailParams,
          master_id: bussinessId,
          t: +new Date(),
          parent_t: this.$route.query.t,
          // type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.$route.path
        }
      })
    },

    /**
     * @description: 点击明细弹框tab页
     * @param {*}
     * @return {*}
     */

    handleClick() {

    },

    /**
     * @description: 查询重置分页
     * @param {*} row
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 重置搜索框
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 查询
     * @param {*}
     * @return {*}
     */

    getList() {
      this.listLoading = true
      const params = {
        DocModel: 'ZtcTransferIoCheck',
        queryName: 'ZtcTransferIoCheckDetail',
        page_size: this.listQuery.page_size,
        page_no: this.listQuery.page_no,
        Query: {
          master_id: this.listQuery.master_id,
          adj_type: this.listQuery.adj_type,
          oak_spec_no: this.listQuery.oak_spec_no,
          stockout_no: this.listQuery.stockout_no,
          stockin_no: this.listQuery.stockin_no,
          gap_count: this.listQuery.gap_count,
          has_gap: this.listQuery.has_gap ? this.listQuery.has_gap : ''
        }
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * @description: 操作日志
     * @param {*}
     * @return {*}
     */

    handleOpenLog(logId) {
      this.logData = {
        listQuery: {
          key: logId,
          table: 'ztc_transfer_io_check_tbl',
          serviceCode: 'nc'
        }
      }
    },

    /**
     * @description: 只有核对结果为“在途库存留存”、且核对状态为“待处理”的调拨单，可以勾选
     * @param {*} row
     * @return {*}
     */

    selectInit(row, index) {
      if (row.check_result === 1 && row.check_status === 0) {
        return true
      } else {
        return false
      }
    },

    /**
     * @description: 移除
     * @param {*} row
     * @return {*}
     */

    handleDelOpr(row) {
      this.$refs.commonList && this.$refs.commonList.handleDelOpr(row)
    },

    /**
     * @description: 导出
     * @param {*} row
     * @return {*}
     */

    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    },

    /**
     * @description: 生成
     * @param {*} row
     * @return {*}
     */

    handleGenerateData() {
      this.generateDialogVisible = true
    },

    /**
     * @description: 确认生成
     * @param {*}
     * @return {*}
     */
    confirmGenerate() {
      this.$refs.generateForm.validate(valid => {
        if (valid) {
          this.generateLoading = true
          GenerateGapData({
            financialMonth: this.generateForm.financialMonth
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message.success('生成成功')
              this.generateDialogVisible = false
              this.$refs.generateForm.resetFields()
              this.$refs.commonList && this.$refs.commonList.getList()
            } else {
              this.$message.error(res.data.res_message)
            }
          }).finally(() => {
            this.generateLoading = false
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.top_10{
  padding-top: 10px;
}
</style>




