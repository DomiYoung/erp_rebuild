<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogAddBomVisible"
      :visible.sync="dialogAddBomVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      :before-close="handleClose"
      title="选择商品"
      width="35%">
      <div>
        <!-- 搜索项 -->
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item search">
          <div slot="searchHeader" class="promotion-date">
            <el-select
              v-model="listQuery.goods_stage"
              filterable
              clearable
              placeholder="货品类型"
              class="wth_180 filter-item">
              <el-option v-for="item in goodsStageList" :key="item.value" :label="item.name" :value="item.value" @keyup.enter.native="searcHandle"/>
            </el-select>
            <el-input
              v-trim
              v-model="listQuery.wdt_spec_no"
              placeholder="商品编码"
              clearable
              class="wth_150 filter-item"
              @keyup.enter.native="searcHandle" />
            <el-input
              v-trim
              v-model="listQuery.goods_name"
              placeholder="商品名称"
              clearable
              class=" wth_150 filter-item"
              @keyup.enter.native="searcHandle" />
          </div>
          <div slot="searchButton" style="margin-left: 10px" class="searchButton">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="searcHandle">搜索</el-button>
          </div>
        </AdvancedSearch>
        <!-- 选择项 -->
        <el-row class="row_home">
          <el-col :span="14">
            <span class="selsect">已选择 {{ multipleSelection.length }}/{{ total }} )</span>
          </el-col>

        </el-row>
        <!-- 表格 -->
        <el-table
          v-loading="listLoading"
          ref="multipleTable"
          :row-key="getRowKeys"
          :data="tableList"
          :height="500"
          border
          fit
          stripe
          highlight-current-row
          header-cell-class-name="headerstyle2"
          @selection-change="handleSelectionChange">
          <el-table-column :reserve-selection="true" type="selection" label="" align="center" width="40"/>
          <el-table-column label="物料编码" align="center" prop="wdt_spec_no" width="80"/>
          <el-table-column label="物料名称" align="center" prop="goods_name"/>
        </el-table>
        <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      </div>
      <!-- 按钮 -->
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import Pagination from '@/components/Pagination'
import { GetHaltDemandPlannedSkuList } from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
export default {
  components: {
    AdvancedSearch,
    Pagination
  },
  directives: { waves },
  props: {
    list: {
      type: Array,
      default: () => []
    },
    goodsStageList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogAddBomVisible: false,
      listLoading: false,
      listQuery: {
        page_no: 1,
        page_size: 50,
        goods_stage: '8',
        wdt_spec_no: '',
        goods_name: ''
      },
      multipleSelection: [],
      total: 0,
      tableList: []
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
      this.dialogAddBomVisible = true
      this.listQuery.wdt_spec_no = ''
      this.listQuery.goods_name = ''
      this.listQuery.goods_stage = '8'
      this.getList()
    },

    /**
     * @description: 保存处理
     * @param {*} row
     * @return {*}
     */
    handleSubmit() {
      if (this.multipleSelection.length > 0) {
        this.$emit('submit', this.multipleSelection)
        this.dialogAddBomVisible = false
      } else {
        this.$message.error('请选择商品')
      }
    },

    /**
     * @description: 取消
     * @param {*} row
     * @return {*}
     */
    handleClose() {
      this.dialogAddBomVisible = false
    },

    /**
     * @description: 搜索
     * @param {*} row
     * @return {*}
     */
    searcHandle() {
      this.getList()
    },

    /**
     * @description: 获取列表数据
     * @param {*} row
     * @return {*}
     */
    getList() {
      this.listLoading = true
      const params = {
        ...this.listQuery
      }
      GetHaltDemandPlannedSkuList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.tableList = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.list.length > 0) {
            this.multipleSelection = this.list
            this.tableList.forEach(item => {
              this.multipleSelection.forEach(v => {
                if (v.wdt_spec_no === item.wdt_spec_no) {
                  this.$nextTick(() => {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  })
                }
              })
            })
          }
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * @description: 多选标识
     * @param {*} row
     * @return {*}
     */
    getRowKeys(row) {
      return row.wdt_spec_no // id为列表数据的唯一标识
    }
  }
}
</script>

<style lang="scss" scoped>
.botton {
 text-align: center;
}
.row_home {
 margin-top: 30px;
 margin-bottom: 10px;
}
.selsect {
 border: 1px solid rgba(220, 223, 230, 1);
    padding: 3px;
    border-radius: 4px;
    font-size: 12px;
    color: #AAAAAA;
    text-align: left;
}
</style>
