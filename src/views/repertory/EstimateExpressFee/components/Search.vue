<template>
  <div class="mg_bom_10">
    <el-input v-show="isShow" v-model="listQuery.trade_no" class="filter-item wth_180" clearable placeholder="请输入JY单号"/></el-input>
    <el-input v-show="isShow" v-model="listQuery.logistics_no" class="filter-item wth_180" clearable placeholder="请输入运单号"/></el-input>
    <el-select v-show="activeName === 'detail'" v-model="listQuery.warehouse_no" clearable filterable placeholder="请选择仓库" class="filter-item" @keyup.enter.native="handleFilter">
      <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value" />
    </el-select>
    <el-select v-show="activeName === 'result'" v-model="listQuery.logistics_weight_message" clearable filterable placeholder="重量核对结果" class="filter-item" @keyup.enter.native="handleFilter">
      <el-option v-for="item in baseInfo.logistics_weight_message" :key="item.value" :label="item.name" :value="item.value" />
    </el-select>
    <el-select v-show="activeName === 'result'" v-model="listQuery.logistics_amount_message" clearable filterable placeholder="金额核对结果" class="filter-item" @keyup.enter.native="handleFilter">
      <el-option v-for="item in baseInfo.logistics_amount_message" :key="item.value" :label="item.name" :value="item.value" />
    </el-select>
    <el-select v-show="activeName === 'result'" v-model="listQuery.logistics_tolerance_message" clearable filterable placeholder="异常情况" class="filter-item" @keyup.enter.native="handleFilter">
      <el-option v-for="item in baseInfo.logistics_tolerance_message" :key="item.value" :label="item.name" :value="item.value" />
    </el-select>
    <el-select v-show="activeName !== 'result' && activeName !== 'error'" v-model="listQuery.logistics_name" clearable filterable placeholder="请选择物流公司" class="filter-item" @keyup.enter.native="handleFilter">
      <el-option v-for="item in LogisticsList" :key="item.value" :label="item.describe" :value="item.describe"/>
    </el-select>
    <el-select
      v-show="activeName !== 'result' && activeName !== 'error' "
      v-model="listQuery.shop_no"
      :remote-method="
        (query) => {
          remoteMethod(query, 'GetShopListForRemote', 'shopList');
        }
      "
      filterable
      remote
      clearable
      placeholder="请选择店铺"
      class="filter-item"
    >
      <el-option
        v-for="item in shopList"
        :key="item.strValue"
        :label="item.strKey"
        :value="item.strValue"
      />
    </el-select>
    <el-select
      v-show="!isShow"
      v-model="listQuery.brand_no"
      :remote-method="
        (query) => {
          remoteMethod(query, 'GetBrandListForRemote', 'brandList');
        }
      "
      clearable
      placeholder="请选择品牌"
      remote
      filterable
      class="filter-item"
    >
      <el-option
        v-for="item in brandList"
        :key="item.strValue"
        :label="item.strKey"
        :value="item.strValue"
      />
    </el-select>
    <el-select v-show="activeName === 'result'" v-model="listQuery.num_type" clearable filterable placeholder="商品件数>20" class="filter-item wth_150" @keyup.enter.native="handleFilter">
      <el-option v-for="item in common_bool" :key="item.value" :label="item.name" :value="item.value" />
    </el-select>
    <el-select v-show="activeName === 'result'" v-model="listQuery.remark_type" clearable filterable placeholder="有备注" class="filter-item wth_150" @keyup.enter.native="handleFilter">
      <el-option v-for="item in common_bool" :key="item.value" :label="item.name" :value="item.value" />
    </el-select>
    <el-button class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    <el-button :loading="loading" class="filter-item" icon="el-icon-download" @click="handleDown">导出</el-button>
  </div>
</template>
<script>
import { debounce } from 'lodash'
import { EexcuteDataSource } from '@/api/system'
import { GetBaseData,GetBaseDataInt } from '@/api/common'
import { GetLogisticsList // 物流承运商
} from '@/api/repertory/NcFreightProviderTableList'
import Api from '@/api/repertory/settlementParameter'
export default {
  props: {
    activeName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      listQuery: {

      },
      shopList: [],
      brandList: [],
      warehouseList: [],
      LogisticsList: [],
      common_bool:[],
      baseInfo: {},
      loading: false

    }
  },
  computed: {
    isShow() {
      return this.activeName === 'detail' || this.activeName === 'result' || this.activeName === 'error'
    }
  },
  watch: {
    activeName(newValue, oldValue) {
      this.listQuery = {
        logistics_no: '',
        trade_no: '',
        warehouse_no: '',
        logistics_code: '',
        shop_no: '',
        brand_no: '',
        logistics_tolerance_message: '',
        logistics_amount_message: '',
        logistics_weight_message: ''
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      GetBaseData({
        codetypes: 'logistics_weight_message,logistics_amount_message,logistics_tolerance_message,getLogisticsDropDate'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataInt({
        codetypes:
          'common_bool'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.common_bool = response.data.res_content.common_bool
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 选择仓库
      Api.GetWareHouseInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 物流承运商
      GetLogisticsList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.LogisticsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.$emit('search', this.listQuery)
    },
    // 导出
    handleDown() {
      this.loading = true
      this.$emit('upload', this.listQuery)
    },
    /**
   * @description: 品牌远程搜索
   * @param {*} query
   * @return {*}
   */
    remoteMethod(query, codeName, list) {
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

