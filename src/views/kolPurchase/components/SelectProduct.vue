<!-- 选择推广商品 -->
<template>
  <div>
    <div v-if="isShow" class="flex_between_center">
      <el-select
        v-model.trim="nc_id"
        :remote-method="remoteMethod"
        :disabled="disabled"
        :loading="listLoading"
        class="w100"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择商品"
        @change="handleChange">
        <el-option
          v-for="item in list"
          :key="item.product_id"
          :label="item.alias"
          :value="item.product_id" />
      </el-select>
      <el-button v-if="!disabled" style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen"/>
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择推广商品"
      top="5vh"
      width="70%"
      @close="handleClose">
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="brandName"
            placeholder="品牌"
            clearable
            disabled
            filterable
            class="filter-item wth_180"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.wdt_spec_no"
            placeholder="商品编码"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.goods_short_name"
            placeholder="商品简称"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.spu_name"
            placeholder="SPU名称"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.goods_stage"
            filterable
            clearable
            placeholder="货品阶段"
            class="filter-item wth_120"
          >
            <el-option
              v-for="item in baseInfo.goods_stage"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-model="listQuery.goods_name"
            placeholder="SKU名称"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />

          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter" />
        </div>
        <CommonTable
          ref="commonTable"
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :list-query="listQuery"
          :selection="!isShow"
          :row-key="'product_id'"
          :height="400"
          field-conf-method="CelebPromoteProject_GetGoodsList"
          @refresh="getList"
          @rowClick="rowClick"
          @getSelectionData="getSelectionData"
          @handleSelectionChangeAll="handleSelectionChangeAll"/>
      </div>
      <div v-if="!isShow" slot="footer" class="dialog-footer">
        <span>
          <el-button @click="handleClose">取 消</el-button>
          <el-button :disabled ="multipleSelection.length === 0" type="primary" @click="handleAdd">确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getPageList } from '@/api/system'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'ChooseMold',
  components: {
    CommonTable
  },
  props: {
    ncId: {
      type: [String, Number],
      default: ''
    },
    ncName: {
      type: String,
      default: ''
    },
    brandCode: {
      type: String,
      default: ''
    },
    brandName: {
      type: String,
      default: ''
    },
    isShow: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        brand_code: '',
        wdt_spec_no: '',
        spu_name: '',
        goods_name: '',
        goods_stage: ''
      }, // 搜索条件
      list: [],
      multipleSelection: [],
      formdata: {},
      dialogTableVisible: false,
      baseInfo: {},
      loading: false,
      type: '',
      selectList: [],
      nc_id: this.ncId,
      nc_name: this.ncName
    }
  },
  watch: {
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.list = []
      this.getForm()
    },
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.list = []
      this.getForm()
    }
  },
  created() {
    this.getForm()
    this.getInfo()
  },
  methods: {
    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.list.push({ product_id: this.nc_id, alias: this.nc_name })
    },
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'goods_stage'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 打开弹框
     * @param {type}
     * @return {type}
     */
    handleOpen(data) {
      this.dialogTableVisible = true
      this.handleFilter()
      this.$nextTick(() => {
        this.selectList = data
      })
    },

    /**
     * @description: 搜索
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 获取列表
    getList(data = {}) {
      this.listLoading = true
      let listQuery = {}
      this.listQuery.brand_code = this.brandCode
      if (data.tableListQuery) {
        listQuery = Object.assign(this.listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = { ...this.listQuery }
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'PromotionPlanModule',
        queryName: 'GetGoodsList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            const { data_list, total_count } = res.data.res_content
            this.list = data_list
            this.total = total_count

            this.toggleRowSelectionHandle()
          } else {
            this.$message.error(res.data.res_message)
          }
        })
        .finally(() => {
          this.type = ''
          this.listLoading = false
        })
    },

    /**
     * @description: 复选功能
     * @param {type}
     * @return {type}
     */
    toggleRowSelectionHandle() {
      const commonTable = this.$refs.commonTable
      if (commonTable) {
        const table = commonTable.$refs.table
        if (table) {
          this.$nextTick(() => {
            if (this.selectList.length > 0) {
              const selectedIds = new Set(this.selectList.map(item => item.product_id))
              this.list.forEach(outerItem => {
                if (selectedIds.has(outerItem.product_id)) {
                  table.toggleRowSelection(outerItem, true)
                }
              })
            }
            this.$refs.commonTable.doLayout()
          })
        }
      }
    },

    // 明细列表
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 明细列表
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 确认
     * @param {type}
     * @return {type}
     */
    handleAdd() {
      this.$emit('select', this.multipleSelection)
      this.handleClose()
    },

    // 关闭弹框
    handleClose() {
      const commonTable = this.$refs.commonTable
      if (commonTable) {
        const table = commonTable.$refs.table
        if (table) {
          this.$nextTick(() => {
            table.clearSelection()
          })
        }
      }
      this.dialogTableVisible = false
    },

    /**
     * @description: 远程搜索
     * @param {type}
     * @return {type}
     */
    remoteMethod(query) {
      if (query !== '') {
        this.listQuery.spu_name = query
        this.type = 'remote'
        this.getList()
      }
    },
    /**
   * @description: 远程搜索下拉获取code对应那么name
   * @param {type}
   * @return {type}
   */
    handleChange(item) {
      let activeItem = {}
      this.list.forEach(element => {
        if (element.product_id === item) {
          activeItem = element
        }
      })
      this.$emit('select', activeItem)
      this.$emit('update:ncId', activeItem.product_id)
      this.$emit('update:ncName', activeItem.alias)
    },

    rowClick({ row }) {
      if (this.isShow) {
        this.$emit('select', row)
        this.$emit('update:ncId', row.product_id)
        this.$emit('update:ncName', row.alias)
        this.dialogTableVisible = false
      }
    }
  }
}
</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
