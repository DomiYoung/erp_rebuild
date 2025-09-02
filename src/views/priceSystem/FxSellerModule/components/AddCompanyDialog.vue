<!-- 选择订单明细 -->
<template>
  <div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择主体"
      top="5vh"
      width="66%"
    >
      <div>
        <div class="filter-container chooseMain">
          <el-select v-model="listQuery.enterprises_type" v-trim clearable filterable placeholder="境内/外" class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter">
            <el-option v-for="item in enterprises_type_option" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-input v-model="listQuery.name" v-trim placeholder="主体名称" clearable filterable style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-model="listQuery.name_type" v-trim clearable filterable placeholder="主体属性" class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in baseInfo.biz_customer_type"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-button class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :list-query="listQuery"
          :height="500"
          :selection="true"
          field-conf-method="GetCompanyList"
          @refresh="getList"
          @getSelectionData="getSelectionData"
          @handleSelectionChangeAll="handleSelectionChangeAll"
        >
          <template slot="name_type_str" slot-scope="scope">
            <div class="flex_between_center">
              <div>
                <el-tag v-if="scope.row.name_type == 1" type="success">个人</el-tag>
                <el-tag v-if="scope.row.name_type == 0" type="primary">公司</el-tag>
                <span>{{ scope.row.name }}</span>
              </div>
              <i v-if="scope.row.status == 2" class="el-icon-more addcolor" title="待财务审核"></i>
              <i v-if="scope.row.status == 5" class="el-icon-success minuscolor" title="验证通过并推送NC"></i>
            </div>
          </template>
          <template slot="enterprises_type" slot-scope="scope">
            <el-tag v-if="scope.row.enterprises_type == '0'" type="primary">境内</el-tag>
            <el-tag v-if="scope.row.enterprises_type == '1'" type="primary">境外</el-tag>
          </template>
          <template slot="period_start" slot-scope="scope">
            <span>{{ parseTime(scope.row.period_start) }}-{{ parseTime(scope.row.period_end) }}</span>
          </template>
          <!-- is_general_tax -->
          <template slot="is_general_tax" slot-scope="scope">
            <el-tag v-if="scope.row.is_general_tax == 1" type="primary">是</el-tag>
            <el-tag v-if="scope.row.is_general_tax == 2" type="primary">否</el-tag>
          </template>
          <template slot="custom" slot-scope="scope">
            <a v-if="scope.row.business_license" :href="baseurl + scope.row.business_license" target="view_window">
              <svg-icon class-name="link" icon-class="link" />
              点击查看
            </a>
          </template>
        </CommonTable>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible = false">取 消</el-button>
          <el-button
            :disabled="multipleSelection.length === 0"
            type="primary"
            @click="handleAdd"
          >确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetMerchantList } from '@/api/stockcontrol'
import { parseTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'ChooseMold',
  components: {
    CommonTable
  },
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        system_account_no: '',
        system_account_name: '',
        account_type: '',
        tool_no: '',
        provider_name: '',
        brand_code: '',
        shop_no: ''
      }, // 搜索条件
      list: [],
      enterprises_type_option: [
        { value: '0', label: '境内' },
        { value: '1', label: '境外' }
      ],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      brandList: [],
      shopList: [],
      field_conf: {},
      baseInfo: {},
      loading: false,
      type: '',
      multipleSelection: []
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },

  methods: {
    parseTime,
    /**
     * @description: 下拉数据源获取
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 基础下拉源
      GetBaseData({
        codetypes: 'common_bool,biz_customer_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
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
     */
    handleOpen() {
      this.$nextTick(() => {
        // 先清空大部分属性
        this.listQuery = {
          page_size: 50,
          page_no: 1,
          system_account_no: '',
          system_account_name: '',
          account_type: '',
          tool_no: '',
          provider_name: '',
          brand_code: '',
          shop_no: ''
        }
        this.dialogTableVisible = true
        this.$set(this.formdata, 'selectId', null)
        this.getList()
      })
    },

    /**
     * @description: 搜索
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 获取列表方法
     */
    getList() {
      // 如果传入了tableQuery，则覆盖当前的listQuery
      this.listLoading = true
      const params = { ...this.listQuery }
      params.company_type = '2,3'

      GetMerchantList(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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

    /**
     * @description: 弹框确认操作
     * @param {type}
     * @return {type}
     */
    handleAdd() {
      this.multipleSelection.forEach((item) => {
        item.id = 0
      })
      this.$emit('select', this.multipleSelection)
      this.dialogTableVisible = false
    },

    /**
     * @description: 多选操作
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 全选操作
     */
    handleSelectionChangeAll(val) {
      this.multipleSelection = val
    }

  }
}
</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
