<template>
  <el-dialog
    :visible.sync="dialogTableVisible"
    :close-on-click-modal="false"
    :append-to-body="true"
    title="引用费用申请单"
    top="5vh"
    width="1300px">
    <div>
      <div class="filter-container chooseMain">
        <el-input
          v-model="listQuery.payment_company_name"
          placeholder="付款公司"
          clearable
          disabled
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-model="listQuery.provider_name"
          placeholder="供应商"
          clearable
          disabled
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter" />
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
          style="width:150px"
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
          style="width:150px"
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
          @keyup.enter.native="handleFilter" />
        <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter" />
      </div>
      <CommonTable
        :list="list"
        :total="total"
        :list-loading="listLoading"
        :height="500"
        :selection="true"
        field-conf-method="GetFeeApplicationOrder"
        @refresh="getList"
        @getSelectionData="getSelectionData"/>
    </div>
    <div slot="footer" class="dialog-footer">
      <span>
        <el-button @click="dialogTableVisible=false">取 消</el-button>
        <el-button :disabled ="multipleSelection.length > 0 ?false:true" type="primary" @click="handleAdd">确定</el-button>
      </span>
    </div>
  </el-dialog>
</template>
<script>
import {
  EexcuteDataSource,
  getPageList
} from '@/api/system'
// import Api from '@/api/platformRecharge/index'
import { debounce } from 'lodash'
// import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
export default {
  components: {
    CommonTable
  },
  props: {
    // 查询参数
    detailQuery: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        brand_code: '',
        shop_no: '',
        pay_status: '0,10',
        status: '20'
      },
      list: [],
      total: 0,
      brandList: [],
      shopList: [],
      multipleSelection: []
    }
  },
  methods: {
    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    handleOpen() {
      this.$nextTick(() => {
        this.dialogTableVisible = true
        this.listQuery.page_no = 1
        this.listQuery.page_size = 50
        this.listQuery = Object.assign(this.listQuery, this.detailQuery)
        this.getList()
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
        docModel: 'ExpenseApplicationDetailModule',
        queryName: 'GetExpenseApplicationDetailList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, total_count } = res.data.res_content
          this.list = data_list
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.listLoading = false
      })
    },
    /**
     * @description: 源字段列表勾选
     * @param {type}
     * @return {type}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
   * @description: 确认
   * @param {type}
   * @return {type}
   */
    handleAdd() {
      console.log('this.multipleSelection', this.multipleSelection)
      this.$emit('select', this.multipleSelection)
      this.dialogTableVisible = false
    },
    /**
   * @description: 品牌远程搜索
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
