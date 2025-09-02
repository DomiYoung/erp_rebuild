<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2024-08-20 16:12:21
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\ActivityProductList\index.vue
-->
<template>
  <div class="">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入商品编码" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.brand_code" :remote-method="remoteBrand" class="filter-item" clearable style="width: 150px;" remote placeholder="品牌" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.goods_type" class="filter-item" clearable style="width: 150px;" placeholder="商品类型" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.PromotionApplyGoodsType" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves v-if="listType > 1" class="filter-item" type="primary" icon="el-icon-plus" @click="multiJoinActivity">批量加入活动</el-button>
      <el-button v-waves v-if="listType < 2" class="filter-item" type="primary" icon="el-icon-plus" @click="exitActivity">批量退出活动</el-button>
      <ProductTab
        ref="productTab"
        :from-path="fromPath"
        :formdata="objData"
        @getCurrentActiveName="getCurrentActiveName"
        @getCurrentList="getCurrentList" />
      <MainProduct
        v-if="+objData.type===0"
        ref="mainProduct"
        :type="type"
        :is-no-show="true"
        :obj-data="objData"
        :list-loading="listLoading"
        :list-data="listData"
        :selection="true"
        :is-can-right-opr="false"
        @refresh="refresh"
        @getCurrentList="getCurrentList"
        @getGoodsData="getGoodsData" />
    </div>
  </div>
</template>

<script>
import Apis from '@/api/activitySetpriceManagement/activityDetail.js'
import ListApis from '@/api/activitySetpriceManagement/activityManagementList.js'
import MainProduct from '../MainProduct' // 主商品
import { mapMutations, mapGetters } from 'vuex' // 引入mapMutations
import { GetBaseData, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import ProductTab from '../productTab' // 商品tab页

import {
  deepClone
} from '@/utils/index'

export default {
  name: 'ActivityProductList',
  components: {
    MainProduct,
    ProductTab
  },
  directives: {
    waves
  },
  props: {
    // // 列表数据源
    // listData: {
    //     type: Object
    // },
    // 来源于哪里 例如列表点击活动商品
    fromPath: {
      type: [String, Number]
    },
    // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
    type: {
      type: [String, Number]
    },
    listType: {
      type: [String, Number],
      default: 2
    }, // 1 查询活动商品列表 2 查询商品列表
    isCanRightOpr: {
      type: Boolean
    },
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      listQuery: {
        goods_no: '',
        goods_name: '',
        brand_code: '',
        goods_type: ''
      },
      brandList: [], // 品牌
      baseInfo: {},
      listLoading: false,
      listData: {},
      orderFlag: this.$route.query.type, // 1 新增 2 修改 3 查看
      childData: [], // 从子级来的数据 选择的商品
      proType: '', // 1 单品促销、满送主商品 3 满送赠品
      tabIndex: 1 // 满送主商品
    }
  },
  computed: {
    ...mapGetters(['filterObj', 'activityFormdata', 'productTabSelected', 'mainProduct', 'productTabObj', 'chooseListProduct',
      'msMainGroupProduct', 'msMainProduct', 'msGiftProduct', 'msGiftGroupProduct', 'msGiftGroupProductSku', 'msMainGroupProductSku'])
  },
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.getInfo()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
  },
  mounted() {

  },
  methods: {
    deepClone,
    ...mapMutations({
      joinOrExitActivity: 'SET_MAIN_PRODUCT',
      setMsMainProduct: 'SET_MS_MAIN_PRODUCT',
      setMsGiftProduct: 'SET_MS_GIFT_PRODUCT',
      setMsMainProductSku: 'SET_MAIN_GROUP_PRODUCT_SKU',
      setMsGiftProductSku: 'SET_MS_GIFT_GROUP_PRODUCT_SKU',
      setTabProductSelected: 'SET_TAB_PRODUCT_SELECTED',
      setMainGroupProduct: 'SET_MAIN_GROUP_PRODUCT',
      setMsGiftGroupProduct: 'SET_MS_GIFT_GROUP_PRODUCT'
    }),
    /**
         * @description: 初始化数据
         * @param {*}
         * @return {*}
         */
    async getInfo() {
      await GetBaseData({
        codetypes: 'PromotionApplyGoodsType'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getCurrentList()
    },
    /**
         * @description: 点击tab获取tab
         * @param {*}
         * @return {*}
         */
    getCurrentActiveName(val) {
      this.tabIndex = val
    },
    /**
         * @description: 获取当前模式下的列表
         * @param {*}
         * @return {*}
         */
    getCurrentList(val) {
      // 赠品套装
      +this.listType < 2 && +this.tabIndex === 4 && this.getGiftSuiteProductList();
      // 主商品套装
      +this.listType < 2 && +this.tabIndex === 2 && this.getSuiteProductList();
      // 赠品
      +this.listType < 2 && +this.tabIndex === 3 && this.getGiftProductList();
      +this.listType === 2 && this.getList()
      this.listType < 2 && +this.tabIndex === 1 && this.getMainProductList()
    },

    getGoodsData(data) {
      const { flag, list } = data
      this.proType = flag
      this.childData = list
    },
    /**
         * @description: 获取品牌
         * @param {*} name
         * @return {*}
         */
    GetBrandList(name) {
      GetBrandList({ ...this.queryList, brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    refresh(data) {
      const { tableListQuery } = data;
      // this.getList( tableListQuery );
      +this.listType === 2 && this.getList(tableListQuery)
      this.listType < 2 && this.getMainProductList(tableListQuery)
      this.$emit('refresh', data)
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
         * @description: 查询商品列表
         * @param {type}
         * @return {type}
         */
    getList(pageObj = {}) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery, pageObj)
      this.$nextTick(() => {
        const { main_goods_list = [], gift_goods_suit_list = [], gift_goods_list = [], main_goods_suit_list = [] } = this.activityFormdata
        let resourceData = []
        switch (+this.type) {
          case 1:
            resourceData = main_goods_list
            listQuery['filter_list'] = resourceData.map(item => {
              return {
                goods_no: item.goods_no,
                goods_type: item.goods_type
              }
            })
            if (!main_goods_suit_list) {
              break
            }
            for (let i = 0; i < main_goods_suit_list.length; i++) {
              const temp = main_goods_suit_list[i]['main_goods_suit_detail_list']
              for (let j = 0; j < temp.length; j++) {
                listQuery['filter_list'].push({
                  goods_no: temp[j].goods_no,
                  goods_type: temp[j].goods_type
                })
              }
            }
            break
          case 2:
            if (!main_goods_list) {
              break
            }
            resourceData = [...(main_goods_list || []), ...(this.objData['list'] || [])] || []
            listQuery['filter_list'] = resourceData.map(item => {
              return {
                goods_no: item.goods_no,
                goods_type: item.goods_type
              }
            })
            break
          case 3:
            resourceData = gift_goods_list
            listQuery['filter_list'] = resourceData.map(item => {
              return {
                goods_no: item.goods_no,
                goods_type: item.goods_type
              }
            })
            if (!gift_goods_suit_list) {
              break
            }
            for (let i = 0; i < gift_goods_suit_list.length; i++) {
              const temp = gift_goods_suit_list[i]['gift_goods_suit_detail_list']
              for (let j = 0; j < temp.length; j++) {
                listQuery['filter_list'].push({
                  goods_no: temp[j].goods_no,
                  goods_type: temp[j].goods_type
                })
              }
            }
            break
          case 4:
            if (!gift_goods_list) {
              break
            }
            resourceData = [...gift_goods_list, ...this.objData['list']] || []
            listQuery['filter_list'] = resourceData.map(item => {
              return {
                goods_no: item.goods_no,
                goods_type: item.goods_type
              }
            })
            break
          default:
            resourceData = main_goods_list
            listQuery['filter_list'] = resourceData.map(item => {
              return {
                goods_no: item.goods_no,
                goods_type: item.goods_type
              }
            })
            break
        }

        listQuery['active_time_from'] = this['activityFormdata'].active_time_from
        listQuery['active_time_to'] = this['activityFormdata'].active_time_to
        Apis.GetProductList(listQuery).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            const list = response.data.res_content.data_list
            const total = response.data.res_content.total_count
            const fieldConf = response.data.res_content.field_conf
            const _cpFieldList = fieldConf.field_list.slice(0)
            const temp = deepClone(_cpFieldList[0])
            temp['text_align'] = 'center'
            temp['field_width'] = 60
            temp['field_sort'] = 9999
            temp['field_name'] = '操作'
            temp['field_code'] = 'operation'
            temp['field_type'] = 'string'
            temp['is_slot'] = 1
            temp['is_show'] = 1
            _cpFieldList.push(temp)

            fieldConf['field_list'] = _cpFieldList
            this.$set(this, 'listData', { list, total, fieldConf })
          } else {
            return this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    /**
         * @description: 查询主商品列表
         * @param {type}
         * @return {type}
         */
    getMainProductList(pageObj = {}) {
      this.listLoading = true
      console.log('this.objData', this.objData)
      const { id } = this.objData
      const listQuery = Object.assign({}, this.listQuery, pageObj)
      listQuery['active_time_to'] = this.chooseListProduct.active_time_to
      listQuery['active_time_from'] = this.chooseListProduct.active_time_from
      listQuery['id'] = id
      listQuery['quit_flag'] = this.fromPath === 'list' ? 1 : 0
      ListApis.GetMainProductList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          const total = response.data.res_content.total_count
          const fieldConf = response.data.res_content.field_conf
          const _cpFieldList = fieldConf.field_list.slice(0)
          const _temp = deepClone(_cpFieldList[0])
          _temp['text_align'] = 'right'
          _temp['field_width'] = 80
          _temp['field_sort'] = 9998
          _temp['field_name'] = '销售数量'
          _temp['field_code'] = 'sales_num'
          _temp['field_type'] = 'string'
          _temp['is_slot'] = 1
          _temp['is_show'] = 1
          _cpFieldList.push(_temp)
          const temp = deepClone(_cpFieldList[0])
          temp['text_align'] = 'center'
          temp['field_width'] = 60
          temp['field_sort'] = 9999
          temp['field_name'] = '操作'
          temp['field_code'] = 'operation'
          temp['field_type'] = 'string'
          temp['is_slot'] = 1
          temp['is_show'] = 1
          _cpFieldList.push(temp)

          fieldConf['field_list'] = _cpFieldList;
          +this.objData.type === 0 && this.$set(this, 'listData', { list, total, fieldConf }); // 主商品
          +this.objData.type === 1 && this.setMsMainProduct(list) // 满送 主商品
          // this.$nextTick(()=>{
          //     this.$refs['productTab'].$refs['MsMainProduct'].$refs['commonTable'].doLayout();
          // });
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 获取主商品套装活动商品
         * @param {type}
         * @return {type}
         */
    getSuiteProductList(pageObj = {}) {
      this.listLoading = true
      console.log('this.objData', this.objData)
      const { id } = this.objData
      const listQuery = Object.assign({}, this.listQuery, pageObj)
      listQuery['id'] = id
      listQuery['quit_flag'] = this.fromPath === 'list' ? 1 : 0
      ListApis.GetSuiteProductList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          const total = response.data.res_content.total_count
          const fieldConf = response.data.res_content.field_conf
          const _cpFieldList = fieldConf.field_list.slice(0)
          const temp = deepClone(_cpFieldList[0])
          temp['text_align'] = 'center'
          temp['field_width'] = 60
          temp['field_sort'] = 9999
          temp['field_name'] = '操作'
          temp['field_code'] = 'operation'
          temp['field_type'] = 'string'
          temp['is_slot'] = 1
          temp['is_show'] = 1
          _cpFieldList.push(temp)

          fieldConf['field_list'] = _cpFieldList
          this.$set(this, 'listData', { list, total, fieldConf })
          this.setMainGroupProduct(list)
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 获取赠品活动商品
         * @param {type}
         * @return {type}
         */
    getGiftProductList(pageObj = {}) {
      this.listLoading = true
      console.log('this.objData', this.objData)
      const { id } = this.objData
      const listQuery = Object.assign({}, this.listQuery, pageObj)
      listQuery['id'] = id
      listQuery['quit_flag'] = this.fromPath === 'list' ? 1 : 0
      ListApis.GetGiftProductList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          const total = response.data.res_content.total_count
          const fieldConf = response.data.res_content.field_conf
          const _cpFieldList = fieldConf.field_list.slice(0)
          const temp = deepClone(_cpFieldList[0])
          temp['text_align'] = 'center'
          temp['field_width'] = 60
          temp['field_sort'] = 9999
          temp['field_name'] = '操作'
          temp['field_code'] = 'operation'
          temp['field_type'] = 'string'
          temp['is_slot'] = 1
          temp['is_show'] = 1
          _cpFieldList.push(temp)

          fieldConf['field_list'] = _cpFieldList
          this.$set(this, 'listData', { list, total, fieldConf })
          this.setMsGiftProduct(list) // 赠品
          this.$nextTick(() => {
            this.$refs['productTab'].$refs['GiftProduct'].$refs['giftProductTable'].doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 获取赠品套装活动商品
         * @param {type}
         * @return {type}
         */
    getGiftSuiteProductList(pageObj = {}) {
      this.listLoading = true
      console.log('this.objData', this.objData)
      const { id } = this.objData
      const listQuery = Object.assign({}, this.listQuery, pageObj)
      listQuery['id'] = id
      listQuery['quit_flag'] = this.fromPath === 'list' ? 1 : 0
      ListApis.GetGiftSuiteProductList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          const total = response.data.res_content.total_count
          const fieldConf = response.data.res_content.field_conf
          const _cpFieldList = fieldConf.field_list.slice(0)
          const temp = deepClone(_cpFieldList[0])
          temp['text_align'] = 'center'
          temp['field_width'] = 60
          temp['field_sort'] = 9999
          temp['field_name'] = '操作'
          temp['field_code'] = 'operation'
          temp['field_type'] = 'string'
          temp['is_slot'] = 1
          temp['is_show'] = 1
          _cpFieldList.push(temp)

          fieldConf['field_list'] = _cpFieldList
          this.$set(this, 'listData', { list, total, fieldConf })
          this.setMsGiftGroupProduct(list)
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 右键操作
         * @param {*} childProps
         * @return {*}
         */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      isCanRightOpr && this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getCurrentList()
    },
    /**
         * @description: 批量加入活动
         * @param {*}
         * @return {*}
         */
    multiJoinActivity() {
      const { type } = this.activityFormdata;
      // 单品促销 主商品
      +type === 0 && +this.proType === 1 && this.joinOrExitActivity(this.unique({
        code: 'guid',
        arr: [...this.childData, ...this.mainProduct]
      }));
      // 满送 主商品
      +type === 1 && +this.proType === 1 && this.setMsMainProduct(this.unique({
        code: 'guid',
        arr: [...this.childData, ...this.msMainProduct]
      }));
      // 满送 赠品
      +type === 1 && +this.proType === 3 && this.setMsGiftProduct(this.unique({
        code: 'guid',
        arr: [...this.childData, ...this.msGiftProduct]
      }));
      // 满送 主商品套装
      +type === 1 && +this.proType === 2 && this.setMsMainProductSku(this.unique({
        code: 'guid',
        arr: [...this.childData, ...this.msMainGroupProductSku]
      }));
      // 满送 赠品套装
      +type === 1 && +this.proType === 4 && this.setMsGiftProductSku(this.unique({
        code: 'guid',
        arr: [...this.childData, ...this.msGiftGroupProductSku]
      }))
    },
    /**
         * @description: 清除数组重复
         * @param {*}
         * @return {*}
         */
    unique({
      code,
      arr
    }) {
      let _arr = []
      const obj = {}
      _arr = arr.reduce((pre, cur) => {
        obj[cur[code]] ? '' : (obj[cur[code]] = true) && pre.push(cur)
        return pre
      }, [])
      return _arr
    },
    /**
         * @description: 批量退出活动
         * @param {*}
         * @return {*}
         */
    multiExitActivity() {
      this.joinOrExitActivity(this.mainProduct)
    },
    /**
         * @description: 批量退出活动
         * @param {*}
         * @return {*}
         */
    exitActivity(row) {
      const { type, data = [] } = this.productTabSelected
      if (!this.productTabSelected || data.length <= 0) {
        return
      }
      console.log(this.productTabSelected)

      const { id } = this.objData
      const idList = data.map(item => item.id)

      this.$confirm(`确认退出活动吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              master_id: id, // 活动id
              id: idList,
              type: type // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
            }
            ListApis['QuitPromotion']({
              ...params
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '退出活动成功!'
                })
                this.getCurrentList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    }

  }
}
</script>

