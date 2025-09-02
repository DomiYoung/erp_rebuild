<!--
 * @Author: etong
 * @Date: 2021-03-03 18:04:38
 * @LastEditTime: 2021-08-26 14:07:38
 * @LastEditors: your name
 * @Description: <!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2021-03-03 18:03:59
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\dpcxMainProduct\index.vue
-->
<template>
  <div class="main-product">
    <el-form ref="formData" :model="formData" style="position: relative;">
      <div v-if="flag!=3 && fromPath!='list'" class="multiple-wrapper">
        <el-button :disabled="formData.list.length===0" icon="el-icon-edit" @click="handleMultipleEditStockNum">批量设置活动库存</el-button>
      </div>
      <CommonTable
        ref="commonTable"
        :table-class-name="+flag !== 3?'tableStyle3':'tableStyle2'"
        :height="'400px'"
        :cell-class-name="+flag === 3?'':cellClassName"
        :list="formData.list"
        :total="total"
        :selection="selection"
        :field-conf="fieldConf"
        :is-show-index="isShowIndex"
        :list-loading="listLoading"
        header-cell-class-name="headerstyle2"
        @refresh="getList"
        @rightMenuOperation="rightMenuOperation"
        @cellClick="cellClick">
        <!-- 删除按钮 -->
        <template slot="del_btn" slot-scope="scope">
          <i
            class="el-icon-delete cp"
            @click.prevent="listRowDel( scope.row )"
          ></i>
        </template>

        <!-- 数量 -->
        <template slot="num" slot-scope="scope">
          <el-form-item ref="num" :prop="'list.'+scope.index+'.num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">

            <el-input-number
              v-if="(+flag===1||+flag===2)&&scope.row.isClick"
              :ref="'input_number_num'+scope.row.guid"
              :precision="0"
              :step="1"
              :min="0"
              v-trim v-model="scope.row.num"
              :controls="false"
              class="text-right w100"
              size="mini"
              placeholder="请输入"
              step-strictly
              @focus="focus($event)"/>
            <span v-else :style="{color:scope.row.num?'#606266':'#c0c4cc'}" class="is_require" >{{ scope.row.num?scope.row.num:"请输入" }}</span>
          </el-form-item>
        </template>
        <!-- 红人结算价 -->
        <template slot="celebrity_price" slot-scope="scope">
          <span v-if="+flag===3 || fromPath=='list'">{{ scope.row.celebrity_price }}</span>
          <el-form-item v-else ref="sort" :prop="'list.'+scope.index+'.celebrity_price'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :precision="2" :step="0.01" :min="0" v-trim v-model="scope.row.celebrity_price" :controls="false" class="text-right w100" size="mini" placeholder="请输入" step-strictly @focus="focus($event,'list.'+scope.index+'.num')"/>
          </el-form-item>
        </template>
        <!-- 店铺结算价 -->
        <template slot="shop_price" slot-scope="scope">
          <span v-if="+flag===3 || fromPath=='list'"> {{ scope.row.shop_price }} </span>
          <el-form-item v-else ref="sort" :prop="'list.'+scope.index+'.shop_price'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :precision="2" :step="0.01" :min="0" v-trim v-model="scope.row.shop_price" :controls="false" class="text-right w100" size="mini" placeholder="请输入" step-strictly @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 活动库存 -->
        <template slot="promotion_stock" slot-scope="scope">
          <span v-if="+flag===3 || fromPath=='list'">{{ scope.row.promotion_stock }}</span>
          <!-- <el-form-item v-else ref="promotion_stock" :prop="'list.'+scope.index+'.promotion_stock'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :precision="0" :step="1" :min="0" v-trim v-model="scope.row.promotion_stock" :controls="false" class="text-right w100" size="mini" placeholder="请输入" step-strictly @focus="focus($event)"/>
          </el-form-item> -->
        </template>
        <!-- 操作 -->
        <template slot-scope="scope" slot="operation">
          <el-button round plain @click.prevent="joinActivity( scope.row )">加入</el-button>
          <el-button v-if="false" round plain @click.prevent="exitActivity( scope.row )">退出</el-button>
        </template>
        <!-- 参与活动 -->
        <template slot="participate_activities_num" slot-scope="scope">
          <span v-if="+scope.row.participate_activities_num === 0">0</span>
          <a v-else rel="noopener noreferrer" @click.prevent="gotoProductPage(scope.row)">{{ scope.row.participate_activities_num }}</a>
        </template>
        <!-- 退出活动时间 -->
        <template slot="quit_time" slot-scope="scope">
          <span>{{ scope.row.quit_time }}</span>
        </template>
        <!-- 活动商品 -->
        <template slot="used_num" slot-scope="scope">
          <span>{{ scope.row.used_num || 0 }}</span>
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
            v-if="('list' in joinActivityListData) && recombinationShow"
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
import ActivityDetailList from '../ActivityDetailList' // 活动列表
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { mapMutations, mapGetters } from 'vuex' // 引入mapMutations
import { parseTime, amountFormat, deepClone, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import '@/styles/activitySetpriceManagement/index.scss'

export default {
  name: 'DpcxMainProduct',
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
      flag: this.$route.query.type, // 1 新增 2 修改 3 查看
      objData: {},
      recombinationShow: false,
      detailId: '',
      list: [],
      total: 0,
      fieldConf: {},
      multipleSelection: [],
      formData: {},
      joinActivityListData: {}, // 传入列表数据源
      isClick: false
    }
  },
  computed: {
    ...mapGetters(['activityFormdata', 'mainProduct']),
    isCanShowPrice() {
      return this.checkPermissionByMeta('sqcostCheck', this.$route.meta.page_functions) == '9' ||
      sessionStorage.getItem('isActivityAudit') > 0
    }
  },
  watch: {
    listData: {
      handler: function(newVal, oldVal) {
        if (newVal && 'fieldConf' in newVal) {
          this.$nextTick(() => {
            console.log('create', newVal)
            const { list, total, fieldConf } = newVal
            this.list = list.map(item => {
              item['guid'] = item['goods_no'] + '_' + item['goods_type']
              return item
            })
            this.total = total
            this.fieldConf = fieldConf
          })
        }
      },
      immediate: true,
      deep: true
    },
    activityFormdata: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          if (!this.isNoShow) {
            // 单品促销
            +newVal.type === 0 && this.getFieldList(newVal)
          }
        }
      },
      immediate: true,
      deep: true
    },
    mainProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          // let arr = this.fromPath === 'list' ? newVal.filter(item=>+item.quit_flag!==1):newVal;
          const arr = newVal
          const _list = arr.map(item => {
            item['guid'] = item['goods_no'] + '_' + item['goods_type']
            return item
          })

          this.$set(this.formData, 'list', _list)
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
  },
  methods: {
    checkPermissionByMeta,
    ...mapMutations({
      joinOrExitActivity: 'SET_MAIN_PRODUCT',
      setMsMainProduct: 'SET_MS_MAIN_PRODUCT',
      setMsGiftProduct: 'SET_MS_GIFT_PRODUCT'
    }),
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        column.property === 'celebrity_price' || column.property === 'shop_price' || column.property === 'num'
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
    // 批量修改库存数量
    handleMultipleEditStockNum() {
      this.$prompt('批量设置活动库存', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: async(action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            // const promises = []
            // for (const item of this.formData.list) {
            //   promises.push(new Promise(resolve => {
            //     setTimeout(() => {
            //       this.$set(item, 'num', instance.inputValue)
            //       resolve(true)
            //     })
            //   }))
            // }
            // await Promise.all(promises)
            const list = JSON.parse(JSON.stringify(this.formData.list))
            const listcopy = []
            list.forEach(element => {
              element.num = instance.inputValue
              listcopy.push(element)
            })
            this.formData.list = listcopy
            this.$nextTick(() => {
              this.$refs['formData'].validateField(this.test())
              this.joinOrExitActivity(listcopy)
            })
            instance.confirmButtonLoading = false
            done()
          } else {
            done()
          }
        }
      }).then(({ value }) => {
      }).catch(() => {

      })
    },
    test() {
      const list = JSON.parse(JSON.stringify(this.formData.list))
      const listcopy = []
      list.forEach((element, index) => {
        listcopy.push('list.' + index + '.num')
      })
      return listcopy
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
        obj[cur[code]] ? '' : obj[cur[code]] = true && pre.push(cur)
        return pre
      }, [])
      return _arr
    },
    /**
         * @description: 查看商品参与活动
         * @param {*} childProps
         * @return {*}
         */
    gotoProductPage(childProps) {
      this.recombinationShow = true
      this.$refs.Recombination.handleOpenDialog()
      this.getInfo(childProps)
      // this.detailId = row.id;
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
    getList() {},
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.isCanRightOpr && this.$refs.menu.openMenu(row, column, event)
    },
    /**
         * @description: 加入活动
         * @param {*}
         * @return {*}
         */
    joinActivity(row) {
      // this.$emit('callbackData', [ row ])
      // this.$nextTick(()=>{
      //     const commonTable = this.$refs.commonTable;
      //     const table = commonTable.$refs.table;
      //     table.toggleRowSelection(row);
      // })
    },
    /**
         * @description: 退出活动
         * @param {*}
         * @return {*}
         */
    exitActivity() {

    },
    /**
         * @description: 假删除参加活动的商品
         * @param {*} row
         * @return {*}
         */
    listRowDel(row) {
      const list = this.formData['list'].filter(item => item.guid !== row.guid)
      this.joinOrExitActivity(list)
    },
    /**
         * @description: 推送字段
         * @param {*}
         * @return {*}
         */
    pushField(obj) {
      const { sort, name, code, textAlign, width = 80 } = obj
      this.$nextTick(() => {
        const _cpFieldList = this.fieldConf['field_list'].slice(0)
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
        const list = _cpFieldList.filter(item => item.field_code !== code).sort((a, b) => a.field_sort - b.field_sort)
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
      const { type, settlement_type, price_mode } = row || obj
      console.log('settlement_type', settlement_type)
      switch (+type) {
        case 0: {
          const ishas0 = settlement_type.includes(1)
          const ishas1 = settlement_type.includes(2)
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
          const kcobj = {
            sort: 9,
            name: '活动库存',
            code: 'num',
            textAlign: 'right'
          }
          const xsslobj = {
            sort: 12,
            name: '销售数量',
            code: 'used_num',
            textAlign: 'right'
          }
          const tchdobj = {
            sort: 13,
            width: 90,
            name: '退出活动时间',
            code: 'quit_time'
          }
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
          if (+price_mode === 1 || +price_mode === 2) {
            this.popField('shop_price')
            this.popField('celebrity_price')
          }
          this.pushField(kcobj);
          +this.flag === 3 && this.pushField(xsslobj); //
          (this.fromPath !== 'list' && +this.flag === 3) && this.pushField(tchdobj) // 编辑 且不是从列表来的 显示退出活动时间
          break
        }

        case 1:
          break
        default:
          break
      }
    },
    /**
         * @description: 查询商品参与活动列表
         * @param {type}
         * @return {type}
         */
    getJionActivityList(childProps) {
      const listQuery = {}
      listQuery['active_time_to'] = this.activityFormdata.active_time_to
      listQuery['active_time_from'] = this.activityFormdata.active_time_from
      listQuery['goods_no'] = childProps.spec_no
      listQuery['goods_type'] = childProps.goods_type
      listQuery['query_flag'] = this.fromPath === 'list' ? 0 : 1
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
    /**
         * @description: 选中输入框内容
         * @param {*} event
         * @return {*}
         */
    focus(event) {
      event.currentTarget.select()
    },
    cellClick({ row, column, cell, event }) {
      row.isClick = true
      if (column.property === 'num') {
        this.$nextTick(() => {
          this.$refs['input_number_num' + row.guid].focus()
        })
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
    .multiple-wrapper {
        position: absolute;
        top: -35px;
        right: 0;
    }
    .is_require{
      display: block;
      height: 28px;
    }
    .is-error .is_require{
      border: 1px solid #f56c6c;
    }
</style>

