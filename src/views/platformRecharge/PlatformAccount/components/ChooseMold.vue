<!-- 选择系统账户 -->
<template>
  <div>
    <div v-if="show" class="flex_between_center">
      <el-select
        v-model.trim="nc_id"
        :remote-method="remoteMethod"
        :loading="listLoading"
        class="w100"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择系统账户"
        @change="handleChange">
        <el-option
          v-for="item in moldList"
          :key="item.system_account_no"
          :label="item.system_account_name"
          :value="item.system_account_no" />
      </el-select>
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen"/>
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="引用系统账户"
      top="5vh"
      width="66%">
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="listQuery.system_account_no"
            placeholder="系统账户编码"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.system_account_name"
            placeholder="系统账户名"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.account_type"
            filterable
            clearable
            placeholder="账户类型"
            class="filter-item wth_150"
          >
            <el-option v-for="item in baseInfo.celeb_plateform_recharge_account_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.tool_no"
            filterable
            clearable
            placeholder="投放工具"
            class="filter-item wth_150"
          >
            <el-option v-for="item in toolList" :key="item.tool_no" :label="item.tool_name" :value="item.tool_no"/>
          </el-select>
          <el-input
            v-model="listQuery.provider_name"
            placeholder="供应商名称"
            clearable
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
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter" />
        </div>
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :height="500"
          field-conf-method="AssociationGetSystemAccountList"
          @refresh="getList"
          @rowClick="handleCurrentChange">
          <template slot-scope="scope" slot="action">
            <el-radio v-model="formdata.selectId" :label="scope.row.id">
              <span class="el-radio__label"></span>
            </el-radio>
          </template>
        </CommonTable>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible=false">取 消</el-button>
          <el-button :disabled ="formdata.selectId?false:true" type="primary" @click="handleAdd">确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import {
  EexcuteDataSource,
  getPageList
} from '@/api/system'
import Api from '@/api/platformRecharge/index'
import { debounce } from 'lodash'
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
    typeCom: {
      type: String,
      default: ''
    },
    show: {
      type: Boolean,
      default: true
    },
    companyNo: {
      type: [String, Number],
      default: ''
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
        shop_no: '',
        status: '1',
        flag: this.typeCom === 'PlatformAccount' ? 1 : 0
      }, // 搜索条件
      nc_id: this.ncId,
      nc_name: this.ncName,
      list: [],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      brandList: [],
      shopList: [],
      toolList: [],
      field_conf: {},
      baseInfo: {},
      loading: false,
      type: ''
    }
  },

  watch: {
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.moldList = []
      this.getForm()
    },
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.moldList = []
      this.getForm()
    }
  },
  created() {
    this.getInfo()
  },

  methods: {
    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.moldList.push({ system_account_no: this.nc_id, system_account_name: this.nc_name })
    },

    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 基础下拉源
      GetBaseData({
        codetypes: 'celeb_plateform_recharge_account_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          if (this.typeCom === 'PlatformAccount') {
            response.data.res_content = response.data.res_content
          }
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 投放工具
      Api.GetAllTool().then(response => {
        if (response.data.res_status_code === '0') {
          this.toolList = response.data.res_content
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
    handleOpen() {
      this.$nextTick(() => {
        this.listQuery.system_account_no = ''
        this.listQuery.system_account_name = ''
        this.listQuery.account_type = ''
        this.listQuery.tool_no = ''
        this.listQuery.provider_name = ''
        this.listQuery.brand_code = ''
        this.listQuery.shop_no = ''
        this.dialogTableVisible = true
        this.$set(this.formdata, 'selectId', null)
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

    /**
   * @description: 列表
   * @param {type}
   * @return {type}
   */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    // 获取列表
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
        docModel: 'SystemAccountModule',
        queryName: 'GetSystemAccountList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, total_count } = res.data.res_content
          if (this.type === 'remote') {
            this.moldList = data_list
          } else {
            this.list = data_list
            this.total = total_count
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.type = ''
        this.listLoading = false
      })
    },

    /**
   * @description: 单选
   * @param {type}
   * @return {type}
   */
    handleCurrentChange({ row }) {
      this.currentSelectItem = row
      this.$set(this.formdata, 'selectId', row.id)
    },

    /**
   * @description: 确认
   * @param {type}
   * @return {type}
   */
    handleAdd() {
      this.$emit('select', this.currentSelectItem)
      this.dialogTableVisible = false
    },

    /**
   * @description: 远程搜索
   * @param {type}
   * @return {type}
   */
    remoteMethod(query) {
      if (query !== '') {
        this.listQuery.system_account_name = query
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
      this.moldList.forEach(element => {
        if (element.system_account_no === item) {
          activeItem = element
        }
      })
      this.$emit('select', activeItem)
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
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
display: none !important;
}
</style>
