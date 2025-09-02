<!-- 选择 -->
<template>
  <div>
    <div class="flex_between_center">
      <el-select
        v-model.trim="nc_id"
        :remote-method="remoteMethod"
        :loading="listLoading"
        class="w100"
        filterable
        :disabled="isDisabled"
        remote
        reserve-keyword
        placeholder="请选择"
        @change="handleChange"
      >
        <el-option
          v-for="item in moldList"
          :key="item.goods_no"
          :label="item.goods_name_no"
          :value="item.goods_no"
        />
      </el-select>
      <el-button :disabled="isDisabled" style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen" />
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      :title="title"
      top="5vh"
      width="1000px"
    >
      <div>
        <div class="filter-container chooseMain">
          <el-select v-if="isWarehouseAvailable" v-model="listQuery.warehouse_no" v-trim disabled class="filter-item" clearable style="width: 180px;" placeholder="仓库" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in wmsWarehousesList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
          </el-select>
          <el-select
            v-model="listQuery.brand_code"
            :remote-method="remoteBrand"
            :disabled="Boolean(brandCode) "
            clearable
            remote
            placeholder="品牌"
            class="filter-item wth_200"
            filterable
          >
            <el-option
              v-for="item in brandList"
              :key="item.brand_code"
              :label="item.brand_name"
              :value="item.brand_code"
            />
          </el-select>
          <el-input
            v-model="listQuery.wdt_spec_no"
            placeholder="商品编码"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.goods_name"
            placeholder="商品名称"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter"
          />

          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter" />
        </div>
        <CommonTable
          :list="list"
          :total="total"
          :list-query="listQuery"
          :list-loading="listLoading"
          :height="500"
          :field-conf="fieldConf"
          @refresh="getList"
          @rowClick="handleCurrentChange"
        >
          <template slot="action" slot-scope="scope">
            <el-radio v-model="formdata.selectId" :label="scope.row.goods_no">
              <span class="el-radio__label"></span>
            </el-radio>
          </template>
        </CommonTable>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import { GetBrandList } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetProducts, GetProductsWithStock, GetStockIoWarehouse } from '@/api/supplyChain'
import { GetUserListField } from '@/api/erpCommon'

export default {
  name: 'AssemblyOrderChooseModule',
  components: {
    CommonTable
  },
  mixins: [commonMixin],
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
    systemAccountNo: {
      type: String,
      default: ''
    },
    isWarehouseAvailable: {
      type: Boolean,
      default: false
    },
    warehouseNo: {
      type: String,
      default: ''
    },
    isDisabled: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '组装商品'
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        status: 40,
        sku_goods_type_not_in: '5,7,8,10', // 排除商品类型
        level_3_id: '',
        id: '',
        goods_name: '',
        brand_code: '',
        wdt_spec_no: '',
        goods_name_no: '',
        system_account_no: '',
        is_auto_next: '' // 是否选择模板
      }, // 搜索条件
      nc_id: this.ncId,
      nc_name: this.ncName,
      list: [],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      brandList: [],
      field_conf: {},
      loading: false,
      type: '',
      fieldConf: {},
      baseInfo: {},
      wmsWarehousesList: []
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
    },
    nc_id(newVal, oldVal) {
      this.$emit('update:ncId', newVal)
    },
    nc_name(newVal, oldVal) {
      this.$emit('update:ncName', newVal)
    },
    brandCode(newVal, oldVal) {
      if (newVal) {
        this.listQuery.brand_code = newVal
        this.brandList = [
          {
            brand_code: this.brandCode,
            brand_name: this.brandName
          }
        ]
      } else {
        this.listQuery.brand_code = ''
      }
    },
    warehouseNo(newVal, oldVal) {
      if (newVal) {
        this.listQuery.warehouse_no = newVal
      } else {
        this.listQuery.warehouse_no = ''
      }
    }
  },
  created() {
    this.getFieldList()
    this.getInfo()
    this.dataBaseHandle()
    this.getList()
    this.getWmsWarehouses()
  },

  methods: {

    /**
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetErpAssemblyTemplateDetail'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 开始配置数据源
          const fieldConf = response.data.res_content
          // 如果title= 组装商品 ，response.data.res_content.field_list去掉num字段
          if (this.title === '组装商品') {
            fieldConf.field_list = fieldConf.field_list.filter(item => item.field_code !== 'num')
            this.fieldConf = fieldConf
          }
          // 如果title= 拆卸商品 ，response.data.res_content.field_list中num字段的is_slot = 0
          if (this.title === '拆卸商品') {
            fieldConf.field_list.forEach(item => {
              if (item.field_code === 'num') {
                item.is_slot = 0
                item.field_name = '库存量'
              }
            })
            this.fieldConf = fieldConf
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
     * @description: 获取wms仓库
     */
    async getWmsWarehouses() {
      // 获取wms仓库
      await GetStockIoWarehouse().then(response => {
        if (+response.data.res_status_code === 0) {
          this.wmsWarehousesList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('common_bool')
    },
    /**
     * @description: 品牌级联数据回显处理
     * @param {*} data
     * @return {*}
     */
    dataBaseHandle() {
      if (this.ncId && this.moldList.length === 0) {
        this.nc_id = this.ncId
        this.nc_name = this.ncName
        this.getForm()
      }
      if (this.brandCode && this.brandList.length === 0) {
        this.brandList = [
          {
            brand_code: this.brandCode,
            brand_name: this.brandName
          }
        ]
      }
    },

    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.moldList.push({ goods_no: this.nc_id, goods_name_no: this.nc_name })
    },
    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    handleOpen() {
      this.$nextTick(() => {
        this.listQuery.goods_name = ''
        this.listQuery.goods_no = ''
        this.listQuery.brand_code = ''
        this.listQuery.level_3_id = ''
        this.listQuery.goods_name_or_no = ''
        this.listQuery.page_size = 50
        this.listQuery.page_no = 1
        this.dialogTableVisible = true
        this.listQuery.system_account_no = this.systemAccountNo
        // this.$set(this.formdata, 'selectId', null)
        this.type = ''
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
    getList(tableQuery = {}) {
      this.listLoading = true
      const listQuery = Object.assign(
        {},
        this.listQuery,
        tableQuery['tableListQuery']
      )
      // 优化一下这个代码
      const api = this.isWarehouseAvailable ? GetProductsWithStock : GetProducts
      api({
        ...listQuery
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.moldList = []
          if (this.type === 'remote') {
            this.moldList = res.data.res_content.data_list.map(item => {
              return {
                ...item,
                goods_no: item.goods_no,
                goods_name_no: `【${item.wdt_spec_no}】${item.goods_name}`
              }
            })
          } else {
            this.list = res.data.res_content.data_list
            this.total = res.data.res_content.total_count
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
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
      this.nc_id = this.currentSelectItem.goods_no
      this.nc_name = `【${this.currentSelectItem.wdt_spec_no}】${this.currentSelectItem.goods_name}`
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
        this.listQuery.goods_name_or_no = query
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
        if (element.goods_no === item) {
          activeItem = element
        }
      })
      this.nc_id = activeItem.goods_no
      this.nc_name = activeItem.goods_name
      this.$emit('select', activeItem)
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },

    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false, status: 40 }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}

</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
display: none !important;
}
</style>
