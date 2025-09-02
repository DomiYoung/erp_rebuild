<!--
 * @Author: etong
 * @Date: 2021-03-01 16:07:33
 * @LastEditTime: 2021-08-26 14:08:03
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\groupProduct\index.vue
 * @Think first, Program later
-->
<template>
  <div class="main-product">
    <el-form
      ref="ruleForm"
      :model="ruleForm"
      :rules="rules"
      class="ruleForm"
      label-position="right"
      label-width="100px"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="套装名称" prop="suit_name">
            <el-input
              v-trim v-model="ruleForm.suit_name"
              style="width: 200px"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col v-if="type==4" :span="8">
          <el-form-item label="赠送优先级" prop="sort">
            <el-input
              v-trim v-model="ruleForm.sort"
              style="width: 200px"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col v-if="type==4" :span="8">
          <el-form-item label="活动库存" prop="promotion_stock">
            <el-input
              v-trim v-model="ruleForm.promotion_stock"
              style="width: 200px"
              clearable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-divider content-position="left">套装商品</el-divider>
      </el-row>
      <el-row>
        <el-table
          :data="ruleForm['skuList']"
          :cell-class-name="cellClassName"
          class="tableStyle3"
          header-cell-class-name="headerstyle2"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%">
          <el-table-column
            prop="del_btn"
            label=""
            width="40">
            <template slot-scope="scope">
              <i
                class="el-icon-delete cp"
                @click.prevent="listRowDel( scope.row )"
              ></i>
            </template>
          </el-table-column>
          <el-table-column
            prop="spec_no"
            label="商品编码"
            width="80"/>
          <el-table-column
            prop="goods_name"
            label="商品名称"
          />
          <el-table-column
            prop="brand_name"
            width="160"
            label="品牌"/>
          <el-table-column
            prop="goods_type_name"
            width="100"
            label="商品类型"/>
          <el-table-column
            prop="num"
            width="120"
            align="right"
            label="搭配数量">
            <template slot-scope="scope">
              <el-form-item ref="num" :prop="'skuList.'+scope.$index+'.num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                <span v-if="+orderFlag===3">{{ scope.row.num }}</span>
                <el-input-number
                  v-else
                  :precision="0"
                  :step="1"
                  :min="0"
                  v-trim v-model="scope.row.num"
                  :controls="false"
                  class="text-right w100"
                  size="mini"
                  step-strictly
                  placeholder="请输入"
                  @focus="focus($event)"/>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column
            prop="participate_activities_num"
            width="100"
            align="right"
            label="参与活动数">
            <!-- 参与活动 -->
            <template slot-scope="scope">
              <a rel="noopener noreferrer" @click.prevent="gotoProductPage(scope.row)">{{ scope.row.participate_activities_num }}</a>
            </template>
          </el-table-column>
        </el-table>
      </el-row>
      <el-row style="margin:10px 0;">
        <el-input disabled="disabled" readonly placeholder="请选择商品/编码" style="width: 180px"/>
        <el-button
          style="padding: 6px 6px;"
          icon="el-icon-more"
          @click.prevent="handlePurchaseNo"
        />
      </el-row>
      <el-row style="margin:20px 0;">
        <el-checkbox v-trim v-model="saveAfterCheck">保存后继续创建下一条</el-checkbox>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button icon="el-icon-circle-close" @click="handlerClose">取 消</el-button>
      <el-button icon="el-icon-edit" type="primary" @click="handlerSaveDraft">保存</el-button>
    </span>
    <Recombination
      ref="productRecombination"
      :icon-flag="false"
      top="2vh"
      width="1200"
      height="620"
      title="添加商品"
      @handleBeforeClose="handleBeforeClose"
    >
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ProductList v-if="dialogVisible" :type="type" :obj-data="detailData" />
        </transition>
      </div>
    </Recombination>
    <Recombination
      ref="joinActivityRecombination"
      :is-allow-esc-close="false"
      :icon-flag="false"
      top="2vh"
      width="1300"
      title="已参与活动">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ActivityDetailList
            v-if="('list' in joinActivityListData)"
            ref="activityList"
            :list-data="joinActivityListData"
            :base-info="baseInfoData"
            :is-can-right-opr="false" />
        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
import ListApis from '@/api/activitySetpriceManagement/activityManagementList.js'
import { mapGetters, mapMutations } from 'vuex'
import { GetBaseData, GetBrandList } from '@/api/common'
import Recombination from '@/components/Recombination'
// import ProductList from "../ActivityProductList"; // 商品列表
import ActivityDetailList from '../ActivityDetailList' // 活动列表
import waves from '@/directive/waves' // Waves directive
import '@/styles/activitySetpriceManagement/index.scss'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'GroupProduct',
  components: {
    Recombination,
    ProductList: () => import('../ActivityProductList'),
    ActivityDetailList
  },
  directives: {
    waves
  },
  props: {
    // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
    type: {
      type: [String, Number]
    },
    // 1 新增 2 编辑
    flag: {
      type: [String, Number]
    },
    objData: {
      type: Object
    }
  },
  data() {
    return {
      orderFlag: this.$route.query.type, // 1 新增 2 编辑 3 查看
      tableData: {},
      promotion_num: false,
      ruleForm: {
        suit_name: '',
        skuList: []
      },
      dialogVisible: false,
      detailData: {

      },
      rules: {
        suit_name: [
          { required: true, message: '请输入套装名称', trigger: 'blur' }
        ],
        sort: [
          { required: true, message: '请输入赠送优先级', trigger: 'blur' }
        ],
        promotion_stock: [
          { required: true, message: '请输入活动库存', trigger: 'blur' }
        ]
      },
      saveAfterCheck: false,
      saveDraftLoading: false,
      joinActivityListData: {}, // 传入列表数据源
      baseInfoData: {} // 下拉框数据（传递给子组件 不需要在调用一次接口）
    }
  },
  computed: {
    ...mapGetters(['mainProduct', 'msGiftGroupProductSku', 'msMainGroupProductSku']),
    isCanShowPrice() {
      return this.checkPermissionByMeta('sqcostCheck', this.$route.meta.page_functions) == '9' || sessionStorage.getItem('isActivityAudit') > 0
    }
  },
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          console.log('newVal', newVal)
          this.ruleForm = newVal
          const { main_goods_suit_detail_list = [], gift_goods_suit_detail_list = [] } = newVal

          if (+this.type === 2) {
            const _mainGoodsDetail = main_goods_suit_detail_list.map(item => {
              // item['guid'] = item['']
              item['guid'] = item['goods_no'] + '_' + item['goods_type']
              return item
            })
            main_goods_suit_detail_list && this.$set(this.ruleForm, 'skuList', _mainGoodsDetail || [])
          } else {
            const _giftGoodsDetail = gift_goods_suit_detail_list.map(item => {
              // item['guid'] = item['']
              item['guid'] = item['goods_no'] + '_' + item['goods_type']
              return item
            })
            gift_goods_suit_detail_list && this.$set(this.ruleForm, 'skuList', _giftGoodsDetail || [])
          }
        }
      },
      deep: true,
      immediate: true
    },
    msMainGroupProductSku: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal && newVal.length > 0) {
          var obj = {}
          const skuList = this.ruleForm['skuList'] || []
          let arr = [...skuList.slice(0), ...newVal]
          arr = arr.reduce((pre, cur) => {
            obj[cur['guid']] ? '' : (obj[cur['guid']] = true && pre.push(cur))
            return pre
          }, [])
          console.log('arr', arr)
          newVal && this.$set(this.ruleForm, 'skuList', arr)
        }
      },
      deep: true,
      immediate: true
    },
    msGiftGroupProductSku: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal && newVal.length > 0) {
          var obj = {}
          const skuList = this.ruleForm['skuList'] || []
          let arr = [...skuList.slice(0), ...newVal]
          arr = arr.reduce((pre, cur) => {
            obj[cur['guid']] ? '' : (obj[cur['guid']] = true && pre.push(cur))
            return pre
          }, [])
          newVal && this.$set(this.ruleForm, 'skuList', arr)
        }
      },
      deep: true,
      immediate: true
    },
    'ruleForm.skuList': {
      handler: function(newVal, oldVal) {
        if (!newVal) return
        const filterGoods = newVal.map(item => {
          return {
            goods_no: item.goods_no,
            goods_type: item.goods_type
          }
        })
        this.setFilterGoods(filterGoods)
        this.$set(this.detailData, 'list', newVal)
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  methods: {
    checkPermissionByMeta,
    ...mapMutations({
      setTabProduct: 'SET_TAB_PRODUCT',
      setFilterGoods: 'SET_FILTER_GOODS',
      setMainGroupProduct: 'SET_MAIN_GROUP_PRODUCT',
      setMsMainProductSku: 'SET_MAIN_GROUP_PRODUCT_SKU',
      setMsGiftProductSku: 'SET_MS_GIFT_GROUP_PRODUCT_SKU'
    }),
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        column.property === 'num'
      ) {
        return 'inputCell'
      }
    },
    /**
         * @description: click show the choose product popup
         * @param {type}
         * @return:
         */
    handlePurchaseNo: function() {
      this.detailData = {
        type: 0,
        list: this.ruleForm['skuList'] || []
      }

      this.dialogVisible = true
      this.$refs.productRecombination.handleOpenDialog()
    },
    /**
         * @description: close the modal 关闭窗口
         * @param {type}
         * @return:
         */
    handlerClose() {
      this.$emit('handleCloseThat', {
        ref: 'mainGroupRecombination'
      })
      this.dialogVisible = false
      this.detailData = {
        type: 0
      }
      this.setMsMainProductSku([])
      this.setMsGiftProductSku([])
      // this.
    },
    /**
         * @description: 创建套装
         * @param {*}
         * @return {*}
         */
    handlerSaveDraft() {
      if (!this.ruleForm['skuList'] || this.ruleForm['skuList'].length <= 0) {
        this.$message({
          type: 'error',
          message: '请选择套装商品数据！'
        })
        return
      }
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return

        let temp = Object.assign({}, this.ruleForm), skuList = temp['skuList'], _arr = []
        console.log(temp)
        temp['suit_count'] = [...new Set(skuList.map(item => item.goods_no))].length
        temp['suit_num'] = 0
        for (let i = 0; i < skuList.length; i++) {
          temp['suit_num'] += skuList[i]['num']
        }
        _arr.push(temp)

        if (+this.type === 2) {
          temp['main_goods_suit_detail_list'] = this.ruleForm['skuList']
          console.log('_arr_arr_arr', _arr)
          this.setTabProduct({
            'main_goods_suit_list': _arr
          })
        }

        if (+this.type === 4) {
          temp['gift_goods_suit_detail_list'] = this.ruleForm['skuList']
          this.setTabProduct({
            'gift_goods_suit_list': _arr
          })
        }

        // 如果选择了保存创建下一条
        if (this.saveAfterCheck) {
          // this.$refs.ruleForm.resetFields();
          this.$set(this.ruleForm, 'suit_name', '')
          this.$set(this.ruleForm, 'sort', '')
          this.$set(this.ruleForm, 'promotion_stock', '')
          this.$set(this.ruleForm, 'skuList', [])
        } else {
          this.handlerClose()
        }
      })
    },
    handleBeforeClose() {
      this.detailData = {
        type: 0
      }
    },
    getGoodsData() {

    },
    /**
         * @description: 假删除参加活动的商品
         * @param {*} row
         * @return {*}
         */
    listRowDel(row) {
      const list = this.ruleForm['skuList'].filter(item => item.guid !== row.guid)
      this.$set(this.ruleForm, 'skuList', list)
    },
    /**
         * @description: 查看商品参与活动
         * @param {*} childProps
         * @return {*}
         */
    gotoProductPage(childProps) {
      this.$refs.joinActivityRecombination.handleOpenDialog()
      // this.recombinationShow = true;
      this.getInfo(childProps)
    },
    async getInfo(childProps) {
      await GetBaseData({
        codetypes:
                'PromotionApplyDimension,PromotionApplyType,PromotionApplyStatus,PromotionApplyGoodsType'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfoData = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.getJionActivityList(childProps)
      })
    },
    /**
         * @description: 查询商品参与活动列表
         * @param {type}
         * @return {type}
         */
    getJionActivityList(childProps) {
      const listQuery = {}
      listQuery['goods_no'] = childProps.spec_no
      ListApis.GetPromotionList(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list.map(item => {
            item['shop_name'] = item['shop_name'].split(',')
            return item
          })
          const total = response.data.res_content.total_count
          const field_conf = response.data.res_content.field_conf
          this.$set(this, 'joinActivityListData', { list, total, field_conf })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    keyUnique() {

    },
    /**
         * @description: 选中输入框内容
         * @param {*} event
         * @return {*}
         */
    focus(event) {
      event.currentTarget.select()
    }

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {} // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    .main-product .el-table a {
        color: #027DB4;
        text-decoration: underline;
    }
    .recombination .recombination_body .el-form-item--mini.el-form-item {
        margin: 0;
    }
    .main-product {
        /deep/.el-form-item--mini .el-form-item__content, /deep/.el-form-item--mini .el-form-item__label {
            line-height: 28px;
        }
        .dialog-footer {
            // 解决高度塌陷
            float: right;
            margin-top: 10px;
        }
    }
</style>
