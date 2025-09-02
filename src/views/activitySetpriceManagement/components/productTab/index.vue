<!--
 * @Author: your name
 * @Date: 2021-01-19 16:46:56
 * @LastEditTime: 2021-08-10 19:38:33
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\productTab\index.vue
-->
<template>
  <div class="show-detail_tab-container">
    <el-form ref="form" :model="formdata" label-position="right" label-width="100px" style="height:100%;">
      <!-- <MainProduct ref="MainProduct" :id="formdata.id" v-if="+formdata.type===0" /> -->
      <el-tabs v-if="+formdata.type===1" v-trim v-model="activeName">
        <el-tab-pane label="主商品" name="MsMainProduct" >
          <keep-alive>
            <MsMainProduct
              v-show="activeName==='MsMainProduct'&&('field_list' in listData['fieldConf'])"
              ref="MsMainProduct"
              :id="formdata.id"
              :from-path="fromPath"
              :list-data="listData"
              :selection="!flag?true:false"
              :is-can-right-opr="false"
              :is-show-index="true"
              @getGoodsData="getGoodsData"
              @getCurrentList="getCurrentList" />
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="主商品套装" name="MainproGroup" >
          <keep-alive>
            <MainproGroup
              v-show="activeName==='MainproGroup'"
              ref="MainproGroup"
              :from-path="fromPath"
              :id="formdata.id"
              @getCurrentList="getCurrentList"
              @getGoodsData="getGoodsData"/>
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="赠品" name="GiftProduct" >
          <keep-alive>
            <GiftProduct
              v-show="activeName==='GiftProduct'"
              ref="GiftProduct"
              :from-path="fromPath"
              :id="formdata.id"
              @getCurrentList="getCurrentList"
              @getGoodsData="getGoodsData"/>
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane label="赠品套装" name="GiftProGroup" >
          <keep-alive>
            <GiftProGroup
              v-show="activeName==='GiftProGroup'"
              ref="GiftProGroup"
              :from-path="fromPath"
              :id="formdata.id"
              @getCurrentList="getCurrentList"
              @getGoodsData="getGoodsData"/>
          </keep-alive>
        </el-tab-pane>
      </el-tabs>
    </el-form>
  </div>
</template>

<script>
import Apis from '@/api/activitySetpriceManagement/activityDetail.js'
import { mapGetters, mapMutations } from 'vuex'
import {
  GetUserListField
} from '@/api/erpCommon'
import {
  parseTime,
  amountFormat,
  deepClone
} from '@/utils/index'
import MsMainProduct from './msMainProduct' // 主商品
import MainproGroup from './mainProGroup' // 主商品套装
import GiftProduct from './GiftProduct' // 赠品
import GiftProGroup from './giftProGroup' // 赠品套装
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'ProductTab',
  components: {
    // MainProduct,
    MsMainProduct,
    MainproGroup,
    GiftProduct,
    GiftProGroup
  },
  props: {
    data: {
      type: Object,
      default: () => {}
    },
    fromPath: {
      type: String,
      default: ''
    },
    details: {
      type: Array,
      default: () => []
    },
    formdata: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      flag: this.$route.query.type, // 1 新增 2 修改 3 查看
      listLoading: false,
      canAnalysis: false,
      activeName: 'MsMainProduct',
      blankDetail: [],
      finalDetail: [],
      materialDetail: [],
      detailId: '',
      listData: {
        fieldConf: {},
        list: [],
        total: 0
      } // 主商品数据源（单品促销）
    }
  },
  computed: {
    ...mapGetters(['msMainProduct', 'productTabSelected']),
    isCanShowPrice() {
      return this.checkPermissionByMeta('sqcostCheck', this.$route.meta.page_functions) == '9' || sessionStorage.getItem('isActivityAudit') > 0
    }
  },
  watch: {
    // 详情传递
    formdata: {
      handler(newVal, oldVal) {
        const {
          gift_goods_list,
          gift_goods_suit_list,
          main_goods_list,
          main_goods_suit_list,
          type,
          id
        } = newVal
        this.$set(this.listData, 'list', main_goods_list)
      },
      deep: true,
      immediate: true
    },
    msMainProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.$set(this.listData, 'list', newVal)
        }
      },
      deep: true,
      immediate: true
    },
    activeName: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.setTabProductSelected({}) // 切换清除标签页选中数据
          this.$nextTick(() => {
            const { MsMainProduct, MainproGroup, GiftProduct, GiftProGroup } = this.$refs
            MsMainProduct.$refs['commonTable'].$refs['table'] && MsMainProduct.$refs['commonTable'].$refs['table'].clearSelection() // 主商品
            MainproGroup.$refs['tableContainer'].$refs['table'] && MainproGroup.$refs['tableContainer'].$refs['table'].clearSelection() // 主商品套装
            GiftProduct.$refs['giftProductTable'].$refs['table'] && GiftProduct.$refs['giftProductTable'].$refs['table'].clearSelection() // 赠品
            GiftProGroup.$refs['tableContainer'].$refs['table'] && GiftProGroup.$refs['tableContainer'].$refs['table'].clearSelection() // 赠品套装
          })
          switch (newVal) {
            case 'MsMainProduct':
              this.$emit('getCurrentActiveName', 1)
              break
            case 'MainproGroup':
              this.$emit('getCurrentActiveName', 2)
              break
            case 'GiftProduct':
              this.$emit('getCurrentActiveName', 3)
              break
            case 'GiftProGroup':
              this.$emit('getCurrentActiveName', 4)
              break
            default:
              break
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {},

  mounted() {
    // 新增时，单品促销、满送调取获取主商品表头接口
    this.getHeaderMenu()
    if (this.formdata.id && this.fromPath === 'list') {
      this.getMainProduct()
      this.getMainGroupProduct()
      this.getGiftProduct()
      this.getGiftGroupProduct()
    }
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    parseTime,
    amountFormat,
    ...mapMutations({
      setActivityFormData: 'SET_ACTIVITY_FORM_DATA',
      setMainProduct: 'SET_MAIN_PRODUCT',
      setMsMainProduct: 'SET_MS_MAIN_PRODUCT',
      setMsGiftProduct: 'SET_MS_GIFT_PRODUCT',
      setTabProduct: 'SET_TAB_PRODUCT',
      setFilterGoods: 'SET_FILTER_GOODS',
      setMainGroupProduct: 'SET_MAIN_GROUP_PRODUCT',
      setMsGiftGroupProduct: 'SET_MS_GIFT_GROUP_PRODUCT',
      setTabProductSelected: 'SET_TAB_PRODUCT_SELECTED'
    }),
    getList() {

    },

    getCurrentList(val) {
      this.$emit('getCurrentList', val)
    },
    /**
     * @description: 推送字段
     * @param {*}
     * @return {*}
     */
    pushField(obj) {
      const { width, sort, name, code, textAlign = 'left' } = obj
      this.$nextTick(() => {
        const fieldConf = this['listData'].fieldConf
        const _cpFieldList = fieldConf['field_list'].slice(0)
        const isHas = _cpFieldList.find(item => item.field_code === code)
        if (isHas) {
          return
        }
        const temp = deepClone(_cpFieldList[0])
        temp['text_align'] = textAlign
        temp['field_width'] = width
        temp['field_sort'] = sort
        temp['field_name'] = name
        temp['field_code'] = code
        temp['field_type'] = 'string'
        temp['is_slot'] = 1
        temp['is_show'] = 1
        _cpFieldList.push(temp)
        _cpFieldList.sort(function(a, b) {
          return a.field_sort - b.field_sort
        })

        this.$set(this.listData, 'fieldConf', { field_list: _cpFieldList })
      })
    },
    /**
     * @description: 获取主商品表头
     * @param {*}
     * @return {*}
     */
    getHeaderMenu() {
      GetUserListField({ function_method: 'ERPAssistant.Api.Controllers.PromotionApplyController.GetMainProductList' }).then(response => {
        if (response.data.res_status_code == 0) {
          const field_list = response.data.res_content.field_list
          this.$set(this.listData, 'fieldConf', { field_list: field_list })
          const cbj = {
            sort: 3,
            name: '成本价',
            code: 'cost_price',
            textAlign: 'right'
          }
          const sqj = {
            sort: 3,
            name: '税前价',
            code: 'preTax_price',
            textAlign: 'right'
          }
          const delObj = {
            width: 40,
            sort: 0,
            name: '',
            code: 'del_btn'
          }
          const numObj = {
            width: 80,
            sort: 3,
            name: '组内数量',
            code: 'num',
            textAlign: 'right'
          }
          const oprObj = {
            width: 80,
            sort: 20,
            name: '操作',
            code: 'operation',
            textAlign: 'center'
          }
          const tchdobj = {
            sort: 13,
            width: 90,
            name: '退出活动时间',
            code: 'quit_time'
          }
          const xsslobj = {
            sort: 12,
            name: '销售数量',
            code: 'sales_num',
            textAlign: 'right'
          }
          console.log('this.isCanShowPrice', this.isCanShowPrice)
          this.isCanShowPrice && this.pushField(cbj)
          this.isCanShowPrice && this.pushField(sqj);

          (this.fromPath !== 'list' && +this.flag !== 3) && this.pushField(delObj);
          (this.fromPath !== 'list' && +this.flag === 3) && this.pushField(tchdobj); // 编辑 且不是从列表来的 显示退出活动时间
          (this.fromPath === 'list' || +this.flag === 3) && this.pushField(xsslobj) // 编辑 或者来自列表的 显示 销售数量

          this.pushField(numObj)
          this.fromPath === 'list' && this.pushField(oprObj)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 商品数据
     * @param {*} data
     * @return {*}
     */
    getGoodsData(data) {
      this.$emit('getGoodsData', data)
    },
    /**
     * @description: 详情获取主商品
     * @param {*}
     * @return {*}
     */
    getMainProduct() {
      if (this.fromPath === 'list') {
        return
      }

      Apis.GetMainProductList({
        id: this.formdata.id,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          const { type } = this.formdata;
          (type === 0) && this.setMainProduct(list); // 单品促销 主商品
          (type === 1) && this.setMsMainProduct(list) // 满送 主商品
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情获取主商品套装
     * @param {*}
     * @return {*}
     */
    getMainGroupProduct() {
      Apis.GetSuiteProductList({
        id: this.formdata.id,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          console.log('list', list)
          this.setMainGroupProduct(list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情获取赠品
     * @param {*}
     * @return {*}
     */
    getGiftProduct() {
      Apis.GetGiftProductList({
        id: this.formdata.id,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          this.setMsGiftProduct(list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情获取赠品套装
     * @param {*}
     * @return {*}
     */
    getGiftGroupProduct() {
      Apis.GetGiftSuiteProductList({
        id: this.formdata.id,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          console.log('list1', list)
          this.setMsGiftGroupProduct(list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }

  }
}
</script>

<style lang="scss" scoped>
/deep/ .el-tabs__item {
  color: #606266;
  
}
/deep/ .el-tabs__content {
    overflow: visible;
}
</style>
