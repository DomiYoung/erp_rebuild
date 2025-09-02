<template>
  <div>
    <div class="app-container padding-10-container">
      <div v-if="multipleSelection.length === 0" class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item search mg_bom_20"
        >
          <div slot="searchHeader" class="promotion-date">
            <el-input
              v-trim
              v-model="listQuery.name"
              class="filter-item wth_180"
              placeholder="单据名称"
              clearable
              filterable
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.type"
              class="filter-item wth_180"
              placeholder="业务单据类型"
              clearable
              filterable
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.order_no"
              class="filter-item wth_180"
              placeholder="业务单据编号"
              clearable
              filterable
              @keyup.enter.native="handleFilter"
            />
            <el-date-picker
              v-model="listQuery.create_time_start"
              :picker-options="pickerOptionsStart"
              value-format="yyyy-MM-dd"
              type="date"
              class="filter-item wth_180"
              placeholder="创建时间起"
            />
            <el-date-picker
              v-model="listQuery.create_time_end"
              :picker-options="pickerOptionsEnd"
              value-format="yyyy-MM-dd"
              type="date"
              class="filter-item wth_180"
              placeholder="创建时间止"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              @click="handleFilter"
            />
          </div>
        </AdvancedSearch>
      </div>
      <!-- 表格 -->
      <el-row v-if="multipleSelection.length > 0" type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="left-choose-container">
            <i class="el-icon-close cp" @click="closeFloatHeader"></i>
          </div>
          <span
            class="choose-text-container"
          >已选择 {{ multipleSelection.length }} 项</span
          >
          <div class="opr-button-container">
            <el-button round @click="pushNCHandle">明细转交</el-button>
          </div>
        </el-col>
      </el-row>
      <CommonTable
        ref="table"
        :height="tableHeight + 'px'"
        :list="list"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        :selection="true"
        @refresh="getList"
        @getSelectionData="SelectionChange"
        @handleSelectionChangeAll="SelectionChange"
      />
    </div>
    <!-- 批量转交 -->
    <SelectUserDialog ref="SelectUserDialog" @transfer="getList"/>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'
import SelectUserCom from '@/views/kolPurchase/DocumentTransfer/components/SelectUserCom'
import SelectUserDialog from '@/views/kolPurchase/DocumentTransfer/components/SelectUserDialog'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'DocumentTransfer',
  components: {
    CommonTable,
    AdvancedSearch,
    SelectUserCom,
    SelectUserDialog
  },
  mixins: [resizableTableMixin, commonMixin],
  data() {
    return {
      baseInfo: {},
      listQuery: {
        page_no: 1,
        page_size: 50,
        name: null,
        type: '',
        order_no: '',
        create_time_end: '',
        create_time_start: ''
      },
      multipleSelection: [],
      field_conf: {},
      total: 0,
      list: [],
      listLoading: false,
      visibleUser: false,
      pickerOptionsStart: {
        disabledDate: (time) => {
          const endDateVal = this.listQuery.create_time_end
          if (endDateVal) {
            return (
              time.getTime() > new Date(endDateVal).getTime()
            )
          }
        }
      },
      pickerOptionsEnd: {
        disabledDate: (time) => {
          const startDateVal = this.listQuery.create_time_start
          if (startDateVal) {
            return (
              time.getTime() < new Date(startDateVal).getTime()
            )
          }
        }
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 多选数据
     * @param {Arrary} 多选数组
     * @return {*}
     */
    SelectionChange(data) {
      this.multipleSelection = data
    },

    // 获取列表方法
    async getList(data) {
      if (data && data.tableListQuery) {
        const { page_size, page_no } = data.tableListQuery
        this.listQuery.page_no = page_no
        this.listQuery.page_size = page_size
      }
      this.listLoading = true
      const row = JSON.parse(this.$route.query.row)
      this.listQuery.user_id = row.user_id
      const { page_size, page_no } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        module: 'celeb',
        docModel: row.doc_model,
        queryName: row.query_name,
        Query: {
          ...this.listQuery
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list, field_conf, total_count } = res
        this.list = data_list
        this.field_conf = field_conf
        this.total = total_count
        this.listLoading = false
      }
    },
    // 用户选择方法
    userSelectHandle(item) {
      this.listQuery.action_flag = item.action_flag
      this.listQuery.id = item.id
      this.listQuery.user_name = item.user_name
      this.getList()
    },

    pushNCHandle() {
      this.$refs.SelectUserDialog.openHandle(this.multipleSelection, this.listQuery.user_id, '2')
    },
    /**
     * @description: 关闭头部浮窗事件
     * @param {*}
     * @return {*}
     */
    closeFloatHeader() {
      this.$refs.table.$emit('tableclearSelection', '')
    }
  }
}
</script>
