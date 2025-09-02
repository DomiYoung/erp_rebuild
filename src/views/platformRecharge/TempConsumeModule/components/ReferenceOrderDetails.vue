<!-- 选择订单明细 -->
<template>
  <div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择订单明细"
      top="5vh"
      width="66%"
    >
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="listQuery.purchase_no"
            placeholder="订单编号"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.pr_line_no"
            placeholder="申请单号"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.payment_company_name"
            placeholder="付款公司"
            disabled
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.provider_name"
            placeholder="供应商名称"
            disabled
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.cost_type_name"
            placeholder="费用类型"
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="listQuery.brand_code"
            :remote-method="
              (query) => {
                remoteMethodHandle(query, 'GetBrandListForRemote', 'brandList');
              }
            "
            clearable
            placeholder="品牌"
            remote
            filterable
            class="filter-item"
            style="width: 150px"
          >
            <el-option
              v-for="item in brandList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
          <el-select
            v-model="listQuery.shop_no"
            :remote-method="
              (query) => {
                remoteMethodHandle(query, 'GetShopListForRemote', 'shopList');
              }
            "
            filterable
            remote
            clearable
            placeholder="店铺"
            class="filter-item"
            style="width: 150px"
          >
            <el-option
              v-for="item in shopList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
          <el-input
            v-model="listQuery.create_user_name"
            placeholder="创建人"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-model="listQuery.create_time_begin"
            type="date"
            style="width: 150px"
            value-format="yyyy-MM-dd"
            placeholder="创建时间起"
          />
          <el-date-picker
            v-model="listQuery.create_time_end"
            type="date"
            style="width: 150px"
            value-format="yyyy-MM-dd"
            placeholder="创建时间止"
          />
          <el-button
            icon="el-icon-search"
            class="filter-item"
            type="primary"
            @click="handleFilter"
          />
        </div>
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :height="500"
          :selection="true"
          field-conf-method="Jinjia.CELEB.API.PlateformRecharge.GetIndirectPurchaseOrderList"
          @refresh="getList"
          @getSelectionData="getSelectionData"
          @handleSelectionChangeAll="handleSelectionChangeAll"
        />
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
import { EexcuteDataSource, getPageList } from '@/api/system'
import { debounce } from 'lodash'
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
    this.getInfo()
    this.getList()
  },

  methods: {
    /**
     * @description: 下拉数据源获取
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 基础下拉源
      GetBaseData({
        codetypes: 'cost_type'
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
          ...this.listQuery,
          system_account_no: '',
          system_account_name: '',
          account_type: '',
          tool_no: '',
          brand_code: '',
          shop_no: '',
          // 直接从detailObj复制需要的属性
          payment_company_no: this.detailObj.payment_company_no,
          payment_company_name: this.detailObj.payment_company_name,
          provider_no: this.detailObj.provider_no,
          provider_name: this.detailObj.provider_name,
          order_line_nos: this.detailObj.order_line_nos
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
    getList(data = {}) {
      this.listLoading = true
      let listQuery = {}
      this.listQuery.company_no = this.companyNo || ''
      if (data.tableListQuery) {
        listQuery = Object.assign(this.listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = Object.assign({}, this.listQuery)
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'IndirectPurchaseOrderModule',
        queryName: 'GetIndirectPurchaseOrderList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            const { data_list, total_count } = res.data.res_content
            this.list = data_list
            this.total = total_count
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
    },

    /**
     * @description: 品牌,店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethodHandle(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    /**
     * @description: 品牌,店铺远程搜索公用方法
     * @param {*} query
     * @return {*}
     */
    GetGoodsList: debounce(async function(query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this[list] = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500)
  }
}
</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
