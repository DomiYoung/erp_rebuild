<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select
        v-trim
        v-model="listQuery.query.unit"
        clearable
        filterable
        placeholder="选择单位"
        class="filter-item"
        style="width: 200px"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-button

        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="getList"
      >查询</el-button
      >
      <el-button
        class="filter-item"
        type="primary"
        @click="openAddLadderDialog"
      >添加</el-button
      >
    </div>

    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="openLadderDialog(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="delLadder(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      v-if="isShowAddDialog"
      :visible.sync="isShowAddDialog"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="添加"
      show-close
      width="400px"
    >

      <div>
        <el-input
          v-trim
          v-model="addForm.tiered_pricing"
          placeholder="输入阶梯数量，多个以逗号隔开"
          class="input-with-select"
        >
          <el-select
            slot="prepend"
            v-model="addForm.unit"
            placeholder="请选择"
            class="unit"
          >
            <el-option
              v-for="item in options"
              :key="item.id"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-input>

        <div class="tips">注：相同单位下，阶梯数量不可重复</div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShowAddDialog = false">取消</el-button>
        <el-button
          :loading="addLoading"
          type="primary"
          @click="addLadder()"
        >确认</el-button
        >
      </div>
    </el-dialog>
    <el-dialog :visible.sync="isShowEditDialog" :append-to-body="true" :close-on-click-modal="false" title="编辑" show-close>
      <div class="ss">
        <el-input v-model="editForm.tiered_num" placeholder=" 输入阶梯数量" type="number">
          <el-select
            slot="prepend"
            v-model.number="editForm.unit"
            placeholder="请选择"
            class="unit"
          >
            <el-option
              v-for="item in options"
              :key="item.id"
              :label="item.name"
              :value="item.value"
            />
          </el-select>

        </el-input>

      </div>
      <div class="tips">注：相同单位下，阶梯数量不可重复</div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShowEditDialog = false">取消</el-button>
        <el-button
          :loading="addLoading"
          type="primary"
          @click="editLadder()"
        >确认</el-button
        >
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { AddErpTieredPricingTemplate, getPageList, EditErpTieredPricingTemplate, DelErpTieredPricingTemplate } from '@/api/system'
import { GetBaseDataByCodetype } from '@/api/common'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'ProductLadderConfiguration',
  components: {
    Contextmenu,
    CommonTable
  },
  data() {
    return {
      isShowAddDialog: false,
      isShowEditDialog: false,
      addLoading: false,
      listQuery: {
        query: { unit: '' },
        docModel: 'ErpTieredPricingTemplate',
        queryName: 'ErpTieredPricingTemplateGetPageList'
      },
      listLoading: false,
      list: [],
      total: 0,
      options: [],
      tiered_pricing: 0,
      addForm: { tiered_pricing: '' },
      fieldConf: {},
      editForm: { tiered_num: null, unit: null }

    }
  },
  created() {
    // 获取信息
    this.getBaseData()
    this.getList()
  },
  methods: {
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    // 获取列表

    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign(this.listQuery, {})
      getPageList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count

          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openAddLadderDialog() {
      this.isShowAddDialog = true
    },
    getBaseData() {
      GetBaseDataByCodetype({ codetype: 'measname' }).then(
        (response) => {
          if (response.data.res_status_code === '0') {
            this.options = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    openLadderDialog(row) {
      this.editForm.tiered_num = row.tiered_num
      this.editForm.unit = row.unit
      this.editForm.id = row.id
      this.isShowEditDialog = true
    },
    editLadder(row) {
      if (!this.editForm.tiered_num) {
        this.$message.error('请填写阶梯数量')
        return
      }
      this.editLoading = true
      EditErpTieredPricingTemplate(this.editForm).then(response => {
        this.editLoading = false
        if (response.data.res_status_code === '0') {
          this.isShowEditDialog = false
          this.getList()
          this.$message({
            type: 'success',
            message: '添加成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    addLadder() {
      if (!this.addForm.unit) {
        this.$message({
          type: 'error',
          message: '请选择单位'
        })
        return
      }
      if (!this.addForm.tiered_pricing) {
        this.$message({
          type: 'error',
          message: '请输入数量'
        })
        return
      }
      this.addLoading = true
      AddErpTieredPricingTemplate(this.addForm).then(response => {
        this.addLoading = false
        if (response.data.res_status_code === '0') {
          this.addForm.unit = ''
          this.addForm.tiered_pricing = ''
          this.isShowAddDialog = false
          this.getList()
          this.$message({
            type: 'success',
            message: '添加成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    delLadder(row) {
      this.$confirm('确认删除该阶梯数量?', '操作提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'

      })
        .then(() => {
          DelErpTieredPricingTemplate({ ids: [row.id] }).then(response => {
            this.editLoading = false
            if (response.data.res_status_code === '0') {
              this.getList()
              this.$message({
                type: 'success',
                message: '删除成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {

        })
    }
  }
}
</script>

<style lang="scss" scoped>

/deep/input::-webkit-outer-spin-button,
/deep/input::-webkit-inner-spin-button{
   -webkit-appearance: none !important;
   margin: 0;
}
/deep/input[type="number"]{-moz-appearance:textfield;}

.unit {
  width: 100px;
}
.tips {
  font-size: 12px;
  color: gray;
  margin-top: 15px;
}
</style>
