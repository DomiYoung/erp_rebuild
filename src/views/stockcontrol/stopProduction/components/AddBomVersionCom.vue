<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogAddBomVersionComVisible"
      :visible.sync="dialogAddBomVersionComVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择BOM"
      width="40%">
      <!-- 表格 -->
      <CommonTable
        ref="commonTable"
        :selection="true"
        :select-init="selectInit"
        :list="popoverObj.list"
        :total="0"
        :field-conf-method="popoverObj.fieldConfMethod"
        :list-loading="popoverObj.listLoading"
        :height="400"
        @getSelectionData="handleSelectionChange" >
        <template slot="versionsItem" slot-scope="slotProps">
          <el-select
            v-model="slotProps.row.versionsItem"
            filterable
            placeholder="内部BOM版本"
            class="wth_180 filter-item"
            @change="versionHandle(slotProps.row)">
            <el-option v-for="item in slotProps.row.versions" :key="item.key" :label="item.value" :value="item.key" />
          </el-select>
        </template>
      </CommonTable>
      <!-- 选择项 -->
      <el-row class="row_home">
        <el-col :span="14">
          <span class="selsect">已选择 {{ multipleSelection.length }}/{{ popoverObj.list.length }} )</span>
        </el-col>
      </el-row>
      <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" class="pagination" @pagination="getList" />

      <!-- 按钮 -->
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import pagination from '@/components/Pagination'
import CommonTable from '@/components/CommonTable'
import { GetHaltProductionBomList, GetHaltProductionBomUseCount } from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
export default {
  components: {
    CommonTable,
    pagination
  },
  directives: { waves },
  props: {
    wdtList: {
      type: Array,
      default: () => []
    },
    wdtSpecNo: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogAddBomVersionComVisible: false,
      listLoading: false,
      popoverObj: {
        list: [],
        fieldConfMethod: 'GetAddBomVersionList',
        listLoading: false
      },
      total: 0,
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      multipleSelection: []
    }
  },
  methods: {
    /**
    * @description: 勾选框选中事件
    * @param {*} query
    * @return {*}
    */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 打开弹框
     * @param {*} row
     * @return {*}
     */
    openHandle() {
      this.dialogAddBomVersionComVisible = true
      this.$set(this.popoverObj, 'list', [])
      this.getList()
    },

    /**
     * @description: 保存
     * @param {*} row
     * @return {*}
     */
    handleSubmit() {
      if (this.multipleSelection.length > 0) {
        this.$emit('submit', this.multipleSelection)
        this.dialogAddBomVersionComVisible = false
      } else {
        this.$message.error('请选择BOM')
      }
    },

    /**
     * @description: 关闭弹框
     * @param {*} row
     * @return {*}
     */
    handleClose() {
      this.dialogAddBomVersionComVisible = false
    },

    /**
     * @description: 获取列表数据
     * @param {*} row
     * @return {*}
     */
    getList() {
      const params = {
        wdt_spec_no: this.wdtSpecNo,
        page_no: this.listQuery.page_no,
        page_size: this.listQuery.page_size
      }
      GetHaltProductionBomList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          // 前端处理版本绑定数据
          res.data.res_content.data_list.forEach(item => {
            item.versionsItem = item.versions && item.versions[0].key
          })
          // 列表
          this.popoverObj.list = res.data.res_content.data_list
          // 分页
          this.total = res.data.res_content.total_count
          // 多选的回显
          if (this.wdtList.length > 0) {
            const commonTable = this.$refs.commonTable
            if (!commonTable) return
            this.multipleSelection = this.wdtList
            this.wdtList.forEach(item => {
              this.popoverObj.list.forEach(v => {
                if (v.bom_code === item.bom_code) {
                  this.$nextTick(() => {
                    commonTable.$refs.table.toggleRowSelection(v, true)
                  })
                }
              })
            })
          }
        }
      })
    },

    /**
     * @description: 多选
     * @param {*} row
     * @return {*}
     */
    selectInit(row, index) {
      return true
    },

    /**
     * @description: 版本改变
     * @param {*} row
     * @return {*}
     */
    versionHandle(row) {
      const params = {
        bom_code: row.bom_code,
        version: row.versionsItem
      }
      GetHaltProductionBomUseCount(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.row = res.data.res_content
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.selsect {
 border: 1px solid rgba(220, 223, 230, 1);
    padding: 3px;
    border-radius: 4px;
    font-size: 12px;
    color: #AAAAAA;
    text-align: left;
}
.row_home {
 margin-top: 10px;
}
.pagination {
  margin-left: -15px;
    margin-top: 15px;
}
</style>
