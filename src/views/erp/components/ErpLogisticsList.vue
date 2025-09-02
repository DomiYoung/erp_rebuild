<template>
  <div>
    <Developing title="下载物流公司"/>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      class="tablestyle"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="平台物流公司" sortable="custom" prop="logistics_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平台编码" sortable="custom" prop="logistics_code" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="物流类别" sortable="custom" prop="logistics_type_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_type_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-x="20" :offset-y="580">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="平台物流公司" prop="logistics_name">
              <el-input v-trim v-model="formdata.logistics_name" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="平台编码" prop="logistics_code">
              <el-input v-trim v-model="formdata.logistics_code" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="物流类别" prop="logistics_type">
              <el-select v-trim v-model="formdata.logistics_type" clearable filterable placeholder="物流类别">
                <el-option v-for="item in logisticsList" :key="item.logistics_type" :label="item.logistics_name" :value="item.logistics_type"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getList" /> -->

  </div>
</template>
<script>
import { GetLogisticsByShopid, UpdateShopLogisticsType } from '@/api/erp'
import { LogisticsTypeList } from '@/api/erpCommon'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import Developing from '@/components/Developing'
import { parseTime } from '@/utils/index'
export default {
  name: 'ExpectedShortage',
  components: { Contextmenu, Developing },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    item: {
      type: Object
    },
    shopId: {
      type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      logisticsList: [],
      formdata: {},
      activeTableRow: {},
      dialogFormVisible: false,
      type: 'create',
      rules: {}
    }
  },
  watch: {
    shopId: {
      handler(newValue, oldValue) {
        if (newValue.spec_no !== oldValue.spec_no) {
          this.getList()
        }
      }
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetLogisticsByShopid({ shop_id: this.shopId }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      LogisticsTypeList().then(response => {
        if (response.data.res_status_code == 0) {
          this.logisticsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery1.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery1.direction = 'asc'
      } else {
        this.listQuery1.direction = ''
      }
      this.listQuery1.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery1.page_no = 1
      this.getList()
    },
    handleOpen(row) {
      this.dialogchartVisible = true
      this.query.goods_no = row.good_no
      this.query.warehouse_no = row.warehouse_no
      this.handleLine()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleEdit() {
      this.formdata = Object.assign(this.activeTableRow, {})
      this.dialogFormVisible = true
      this.type = 'edit'
    },
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          UpdateShopLogisticsType({ rec_id: formdata.rec_id, logistics_type: formdata.logistics_type }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    parseTime
  }
}
// {"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"选择仓库","type":"select","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","value":"warehouse_no","label":"warehouse_name"},{"type":"input","placeholder":"7日销量","model":"consider_seven_days_sales"},{"placeholder":"30日销量","type":"input","model":"consider_thirty_days_sales"},{"type":"input","placeholder":"360日销量","model":"consider_last_year_sales"}],"add":{"show":false,"link":""},"table":[{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"仓库名称","prop":"warehouse_name","content":"warehouse_name","type":"text"},{"label":"七日销量","prop":"sevendays_sales_num","content":"sevendays_sales_num","type":"text"},{"prop":"thirtydays_sales_num","content":"thirtydays_sales_num","type":"text","label":"30日销量"},{"prop":"yearly_sales_num","content":"yearly_sales_num","type":"text","label":"360天销量"}],"name":"expectedShortage","file":"stockcontrol","pagesize":"20","port":"GetInsufficientStockGoodsList"}
</script>

<style lang="scss" scoped>
/deep/.tablestyle .headerstyle {
  padding: 0;
}
/deep/.tablestyle .headerstyle .caret-wrapper {
  height: 20px;
}
/deep/.tablestyle .sort-caret {
  border: solid 4px transparent;
}
/deep/.tablestyle .sort-caret.ascending {
  top: -2px;
}
/deep/.tablestyle .sort-caret.descending {
  bottom: 2px;
}
/deep/.tablestyle th,
.el-table--mini td {
  padding: 2px 0;
}
.multi_popper {
  top: 400px !important;
}
.multiple_btn {
  border: 1px solid var(--common_color);
  border-radius: 5px;
  background: var(--common_color);
  color: white;
  padding: 3px 5px;
  margin: 0;
  cursor: pointer;
}
</style>

<style scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>
