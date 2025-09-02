<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2021-08-26 14:08:11
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\productTab\msMainProduct\index.vue
-->
<template>
  <div class="main-product">
    <el-form ref="formData" :model="formData" >
      <CommonTable
        ref="commonTable"
        :table-class-name="+orderFlag !== 3?'tableStyle3':'tableStyle2'"
        :cell-class-name="(+orderFlag === 3 || fromPath === 'list')?'':cellClassName"
        :list="formData.list"
        :total="total"
        :height="'32vh'"
        :selection="selection"
        :field-conf="fieldConf"
        :is-show-index="isShowIndex"
        :list-loading="listLoading"
        header-cell-class-name="headerstyle2"
        @handleSelectionChangeAll="handleSelectionChangeAll"
        @getSelectionData="getSelectionData" >
        <!-- 删除按钮 -->
        <template slot="del_btn" slot-scope="scope">
          <i
            class="el-icon-delete cp"
            @click.prevent="listRowDel( scope.row )"
          ></i>
        </template>
        <!-- 活动商品 -->
        <template slot-scope="scope">
          <a rel="noopener noreferrer" @click="gotoProductPage(scope.row)">{{ scope.row.goods_count }}</a>
        </template>
        <!-- 数量 -->
        <template slot="num" slot-scope="scope">
          <span v-if="+orderFlag===3 || !orderFlag || fromPath === 'list'">{{ scope.row.num }}</span>
          <el-form-item v-else ref="num" :prop="'list.'+scope.index+'.num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :precision="0" :min="0" v-trim v-model="scope.row.num" :controls="false" class="text-right w100" size="mini" placeholder="请输入" @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 活动库存 -->
        <template slot="promotion_stock" slot-scope="scope">
          <el-form-item ref="promotion_stock" :prop="'list.'+scope.index+'.promotion_stock'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :precision="0" :min="0" v-trim v-model="scope.row.promotion_stock" :controls="false" class="text-right w100" size="mini" placeholder="请输入" @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 操作 -->
        <template slot-scope="scope" slot="operation">
          <el-button v-if=" orderFlag && +orderFlag !== 3 " round plain @click.prevent="joinActivity( scope.row )">加入</el-button>
          <el-button v-else round plain @click.prevent="exitActivity( scope.row )">退出</el-button>
        </template>
        <!-- 退出活动时间 -->
        <template slot="quit_time" slot-scope="scope">
          <span>{{ scope.row.quit_time }}</span>
        </template>
        <!-- 参与活动 -->
        <template slot="participate_activities_num" slot-scope="scope">
          <span v-if="+scope.row.participate_activities_num === 0">0</span>
          <a v-else rel="noopener noreferrer" @click.prevent="gotoProductPage(scope.row)">{{ scope.row.participate_activities_num }}</a>
        </template>
        <!-- 活动商品 -->
        <template slot="sales_num" slot-scope="scope">
          <span>{{ scope.row.sales_num || 0 }}</span>
        </template>
        <!-- 成本价 -->
        <template slot="cost_price" slot-scope="scope">
          <span>{{ scope.row.cost_price || 0 }}</span>
        </template>
        <!-- 税前价 -->
        <template slot="preTax_price" slot-scope="scope">
          <span>{{ scope.row.preTax_price || 0 }}</span>
        </template>
      </CommonTable>
    </el-form>
    <Recombination
      ref="Recombination"
      :is-allow-esc-close="false"
      :icon-flag="false"
      :id="detailId"
      top="2vh"
      width="1400"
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
import { GetBaseData, GetBrandList } from '@/api/common'
import { mapMutations, mapGetters } from 'vuex' // 引入mapMutations
import { parseTime, amountFormat, deepClone, addClac } from '@/utils/index'
import ActivityDetailList from '../../ActivityDetailList' // 活动列表
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import '@/styles/activitySetpriceManagement/index.scss'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'MsMainProduct',
  components: {
    CommonTable,
    Recombination,
    ActivityDetailList
  },
  directives: {
  },
  props: {
    // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
    type: {
      type: [String, Number]
    },
    // 列表数据源
    listData: {
      type: Object
    },
    // 是否可以支持右键操作
    isCanRightOpr: {
      type: Boolean
    },
    // 列表loading
    listLoading: {
      type: Boolean,
      default: false
    },
    // 是否显示复选框
    selection: {
      type: Boolean,
      default: false
    },
    // 是否显示序号列
    isShowIndex: {
      type: Boolean,
      default: false
    },
    // 不显示自定义表头插入选项
    isNoShow: {
      type: Boolean,
      default: false
    },
    // 来源于哪里 例如列表点击活动商品
    fromPath: {
      type: [String, Number]
    }
  },
  data() {
    return {
      orderFlag: this.$route.query.type, // 1 新增 2 修改 3 查看 4 复制
      objData: {},
      recombinationShow: false,
      detailId: '',
      list: [],
      total: 0,
      fieldConf: {},
      multipleSelection: [],
      joinActivityListData: {}, // 传入列表数据源
      baseInfoData: {}, // 下拉框数据（传递给子组件 不需要在调用一次接口）
      formData: {}
    }
  },
  computed: {
    ...mapGetters(['activityFormdata',
      'mainProduct', 'msMainGroupProduct', 'msMainProduct',
      'msGiftProduct', 'msGiftGroupProduct', 'chooseListProduct']),
    isCanShowPrice() {
      return this.checkPermissionByMeta('sqcostCheck', this.$route.meta.page_functions) == '9' || sessionStorage.getItem('isActivityAudit') > 0
    }
  },
  watch: {
    listData: {
      handler: function(newVal, oldVal) {
        if (newVal && 'fieldConf' in newVal) {
          this.$nextTick(() => {
            const { list = [], total, fieldConf } = newVal
            const _list = list && list.map(item => {
              item['guid'] = item['goods_no'] + '_' + item['goods_type']
              return item
            })
            this.$set(this.formData, 'list', _list)
            this.total = total
            this.fieldConf = fieldConf
            this.$nextTick(() => {
              this.$refs['commonTable'].doLayout()
            })
          })
        }
      },
      immediate: true,
      deep: true
    },
    // 满送主商品
    msMainProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal.length > 0) {
          // let arr = this.fromPath === 'list' ? newVal.filter(item=>+item.quit_flag!==1):newVal;
          const arr = newVal || []
          const _list = arr.map(item => {
            item['guid'] = item['goods_no'] + '_' + item['goods_type']
            return item
          })
          this.$set(this.formData, 'list', _list)
          this.$nextTick(() => {
            this.$refs['commonTable'].doLayout()
          })
        } else {
          this.$set(this.formData, 'list', [])
        }
      },
      immediate: true,
      deep: true
    },
    activityFormdata: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          if (!this.isNoShow) {
            this.getFieldList(newVal)
          }
        }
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
    this.$nextTick(() => {
      this.$refs['commonTable'] && this.$refs['commonTable'].doLayout()
    })
  },
  methods: {
    checkPermissionByMeta,
    ...mapMutations({
      joinOrExitActivity: 'SET_MAIN_PRODUCT',
      setMsMainProduct: 'SET_MS_MAIN_PRODUCT',
      setMsGiftProduct: 'SET_MS_GIFT_PRODUCT',
      setMsMainProductSku: 'SET_MAIN_GROUP_PRODUCT_SKU',
      setMsGiftProductSku: 'SET_MS_GIFT_GROUP_PRODUCT_SKU',
      setTabProductSelected: 'SET_TAB_PRODUCT_SELECTED'
    }),
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        column.property === 'num'
      ) {
        return 'inputCell'
      }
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
         * @description: 查看商品参与活动
         * @param {*} childProps
         * @return {*}
         */
    gotoProductPage(childProps) {
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
      this.getInfo(childProps)
    },
    /**
         * @description: 取消按钮关闭模态框
         * @param {type}
         * @return {type}
         */
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      this.recombinationShow = false
      this.objData = {}
    },
    /**
         * @description: 关闭
         * @param {type}
         * @return {type}
         */
    handleBeforeClose() {
      this.recombinationShow = false
      this.objData = {}
    },
    /**
         * @description: 查询商品参与活动列表
         * @param {type}
         * @return {type}
         */
    getJionActivityList(childProps) {
      const listQuery = {}
      listQuery['active_time_to'] = this.chooseListProduct.active_time_to
      listQuery['active_time_from'] = this.chooseListProduct.active_time_from
      listQuery['goods_no'] = childProps.spec_no
      listQuery['goods_type'] = childProps.goods_type
      listQuery['quit_flag'] = this.fromPath === 'list' ? 1 : 0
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
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.isCanRightOpr && this.$refs.menu.openMenu(row, column, event)
    },
    /**
         * @description: 假删除参加活动的商品
         * @param {*} row
         * @return {*}
         */
    listRowDel(row) {
      const _list = this.formData['list'].filter(item => item.guid !== row.guid)
      this.setMsMainProduct(_list)
    },
    /**
         * @description: 退出活动
         * @param {*}
         * @return {*}
         */
    exitActivity(row) {
      const commonTable = this.$refs.commonTable
      const table = commonTable.$refs.table
      table.toggleRowSelection(row, true)

      const idList = [row.id]
      this.$confirm(`确认退出活动吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              master_id: row.master_id,
              id: idList,
              type: 1 // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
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
                this.$emit('getCurrentList')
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
    },
    /**
         * @description: 全选
         * @param {*}
         * @return {*}
         */
    handleSelectionChangeAll(data) {
      data && this.callbackData(data)
    },
    /**
         * @description: 获取子组件多选确定后的值
         * @param {*} data
         * @return {*}
         */
    getSelectionData(data) {
      data && this.callbackData(data)
    },
    /**
         * @description: 返回数据处理
         * @param {*}
         * @return {*}
         */
    callbackData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      const obj = {}
      obj['type'] = 1
      obj['data'] = cpData
      this.setTabProductSelected(obj)
    },
    /**
         * @description: 选中输入框内容
         * @param {*} event
         * @return {*}
         */
    focus(event) {
      event.currentTarget.select()
    },
    /**
         * @description: 推送字段
         * @param {*}
         * @return {*}
         */
    pushField(obj) {
      const { sort, name, code } = obj
      this.$nextTick(() => {
        const _cpFieldList = this.fieldConf['field_list'].slice(0)
        const isHas = _cpFieldList.find(item => item.field_code === code)
        if (isHas) {
          return
        }
        const temp = deepClone(_cpFieldList[0])
        temp['text_align'] = textAlign
        temp['field_sort'] = sort
        temp['field_name'] = name
        temp['field_code'] = code
        temp['field_type'] = 'string'
        temp['is_slot'] = 1
        temp['is_show'] = 1
        _cpFieldList.push(temp)

        this.$set(this.fieldConf, 'field_list', _cpFieldList)
      })
    },
    /**
         * @description: 移出字段
         * @param {*}
         * @return {*}
         */
    popField(code) {
      this.$nextTick(() => {
        const _cpFieldList = this.fieldConf.field_list.slice(0)
        const isHas = _cpFieldList.find(item => item.field_code === code)
        if (!isHas) {
          return
        }
        const list = _cpFieldList.filter(item => item.field_code !== code)
        this.$set(this.fieldConf, 'field_list', list)
      })
    },
    /**
         * @description: 设置最新的列表自定义表头
         * @param {*}
         * @return {*}
         */
    getFieldList(row) {
      const obj = deepClone(this.activityFormdata)
      const { type, settlement_type } = row || obj
      switch (+type) {
        case 0: {
          const ishas0 = settlement_type.includes('1')
          const ishas1 = settlement_type.includes('2')
          const cbj = {
            sort: 6,
            name: '成本价',
            code: 'cost_price',
            textAlign: 'right'
          }
          const sqj = {
            sort: 6,
            name: '税前价',
            code: 'preTax_price',
            textAlign: 'right'
          }
          const hrobj = {
            sort: 7,
            name: '红人结算价',
            code: 'celebrity_price',
            textAlign: 'right'
          }
          const jsobj = {
            sort: 8,
            name: '店铺结算价',
            code: 'shop_price',
            textAlign: 'right'
          }
          console.log('进来')
          this.isCanShowPrice && this.pushField(cbj)
          this.isCanShowPrice && this.pushField(sqj)
          if (ishas0 && !ishas1) {
            this.pushField(hrobj)
            this.popField('shop_price')
          }
          if (ishas1 && !ishas0) {
            this.pushField(jsobj)
            this.popField('celebrity_price')
          }
          if (ishas1 && ishas0) {
            this.pushField(hrobj)
            this.pushField(jsobj)
          }
          break
        }
        case 1:
          break
        default:
          break
      }
    }
  },
  destroyed() {} // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    .main-product .el-table a {
        color: #027DB4;
        text-decoration: underline;
    }
</style>
