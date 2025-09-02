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
          <el-button icon="el-icon-search" class="filter-item primary-btn hasIcon-btn" type="primary" @click="handleFilter" />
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
          <el-button :disabled ="formdata.selectId ? false : true" class="filter-item primary-btn hasIcon-btn" type="primary" @click="handleAdd">确定</el-button>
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
  name: 'ChooseSystemAccount',
  components: {
    CommonTable
  },
  props: {
    // 系统账户ID
    ncId: {
      type: [String, Number],
      default: ''
    },
    // 系统账户名
    ncName: {
      type: String,
      default: ''
    },
    // 区分平台账户和其他
    typeCom: {
      type: String,
      default: ''
    },
    // 控制是否展示搜索项
    show: {
      type: Boolean,
      default: true
    },
    // 费用申请单使用该弹框需要默认付款公司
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
    this.getList()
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
     * @description: 初始化表单数据和加载下拉列表信息。
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // celeb_plateform_recharge_account_type:账户类型
      GetBaseData({
        codetypes: 'celeb_plateform_recharge_account_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          if (this.typeCom === 'PlatformAccount') {
            response.data.res_content.celeb_plateform_recharge_account_type = response.data.res_content.celeb_plateform_recharge_account_type.filter(v => v.value !== '1')
          }
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 投放工具数据源获取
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
     * @description:重置列表查询参数。
     */
    resetListQuery() {
      this.listQuery = {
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
      }
    },

    /**
   * @description: 打开选择系统账户的对话框。
   * @param {type}
   * @return {type}
   */
    handleOpen() {
      this.$nextTick(() => {
        this.resetListQuery()
        this.dialogTableVisible = true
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
     * @description: 清空查询条件
     * @param {type}
     * @return {type}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    /**
     * @description: 根据过滤条件获取系统账户列表。
     * @param {type}
     * @return {type}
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
     * @description: 点击当前行回调
     * @param {type}
     * @return {type}
     */
    handleCurrentChange({ row }) {
      this.currentSelectItem = row
      this.$set(this.formdata, 'selectId', row.id)
    },

    /**
     * @description: 确认回调
     * @param {type}
     * @return {type}
     */
    handleAdd() {
      this.$emit('select', this.currentSelectItem)
      this.dialogTableVisible = false
    },

    /**
     * @description: 系统账户远程搜索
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
     * @description: 处理账户选择变化，更新选中的账户信息。
     * @param {String} selectedItem 选中的账户ID。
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
     * 远程搜索品牌或店铺信息。
     * @param {String} query 搜索关键词。
     * @param {String} codeName 数据源名称。
     * @param {String} list 更新的列表名称。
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
