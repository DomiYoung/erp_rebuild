<template>
  <div class="purchaseTemplate">
    <el-dialog :title="title" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" top="5vh" width="1250px">
      <div class="filter-container">
        <el-input
          v-model.trim="listQuery.goods_name"
          placeholder="请输入商品名称"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-model.trim="listQuery.wdt_spec_no"
          placeholder="输入商品编号"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleFilter" />
        <el-button icon="el-icon-search" class="filter-item" @click="handleFilter"/>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="1"
        :data="list"
        :height="500"
        class="tableStyle2"
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
        @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="40"/>
        <el-table-column label="商品编号" prop="wdt_spec_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" width="500" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品单位" prop="unit_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.unit_name }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSure">确 定</el-button>
      </span>

    </el-dialog>
  </div>
</template>

<script>
import { GetBaseDataByCodetype } from '@/api/common'
import { GetMaterialSkuDrop } from '@/api/baseInfo'
import { GetGoodsList } from '@/api/materialListing'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'PurchaseTemplate',
  components: { Pagination },
  props: {
    shareType: {
      type: Number,
      default: 1 // 打开/关闭供应商模态框
    },
    ignore: {
      type: Array,
      default: function() {
        return []
      }
    },
    title: {
      type: String,
      default: '添加物料'
    },
    material_category: {
      type: String,
      default: ''
    },
    material_category_disabled: {
      type: Boolean,
      default: false
    },
    organization_id: {
      type: Number,
      default: null,
      reqiure: true
    }
  },
  data() {
    return {
      listLoading: false,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        goods_type: 1 // 同其他模块的material_category: '001' 一个作用 只取sku 不取包材
      },
      list: [],
      material_id: '',
      material_type_list: [],
      materialList: [],
      multipleSelection: [],
      dialogVisible: false, //
      loading1: false,
      material_category_list: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    // 查询
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      // 物料类别下拉
      GetBaseDataByCodetype({ codetype: 'material_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.material_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
      // 物料类别下拉
      GetBaseDataByCodetype({ codetype: 'product_analysis_options' }).then(
        response => {
          if (+response.data.res_status_code === 0) {
            this.material_category_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message, duration: '5000'
            })
          }
        }
      )
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetGoodsList({
        ...listQuery,
        ignore: this.ignore.join(','),
        organization_id: this.organization_id
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },

    // 点击打开弹窗
    handlePurchaseNo() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.table.clearSelection()

        this.getList()
      })
    },

    handleSelectionChange(val) {
      console.log('val', val)
      this.multipleSelection = val
    },

    handleSure() {
      if (this.multipleSelection.length > 50) {
        this.$message({
          type: 'error',
          message: '所选商品已超过50!', duration: '5000'
        })
        return
      }
      console.log('this.multipleSelection====', this.multipleSelection)
      this.$emit('updateList', this.multipleSelection)
      this.dialogVisible = false
    },

    clearMaterial() {
      this.material_id = ''
      this.materialList = []
    }
  }
}
</script>

<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
.purchaseNo >>> .el-input__inner {
  padding-right: 15px;
  padding-left: 15px;
}
.el-table >>> .warning-row {
  background-color: blue;
}
</style>
