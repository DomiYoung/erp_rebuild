<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2021-08-11 11:22:28
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\productTab\giftProGroup.vue
-->
<template>
  <div class="">
    <el-form ref="formData" :model="formData" style="position: relative;">
      <div v-if="flag!=3 && fromPath!='list'" class="multiple-wrapper">
        <el-button :disabled="formData.list.length===0" icon="el-icon-edit" @click="handleMultipleEditStockNum">批量设置活动库存</el-button>
      </div>
      <CommonTable
        ref="tableContainer"
        :table-class-name="+flag !== 3?'tableStyle3':'tableStyle2'"
        :cell-class-name="(+flag === 3 || fromPath === 'list')?'':cellClassName"
        :list="formData.list"
        :total="total"
        :selection="!flag?true:false"
        :field-conf="listData.fieldConf"
        :height="'32vh'"
        :list-loading="listLoading"
        header-cell-class-name="headerstyle2"
        @handleSelectionChangeAll="handleSelectionChangeAll"
        @getSelectionData="getSelectionData"
        @cellMouseLeave="cellMouseLeave"
        @cellMouseEnter="cellMouseEnter">
        <!-- 删除按钮 -->
        <template slot="del_btn" slot-scope="scope">
          <i
            class="el-icon-delete cp"
            @click.prevent="listRowDel( scope.row )"
          ></i>
        </template>
        <!-- 操作 -->
        <template slot-scope="scope" slot="operation">
          <el-button round plain @click.prevent="exitActivity( scope.row )">退出</el-button>
        </template>
        <!-- 活动商品 -->
        <template slot-scope="scope" slot="suit_num">
          <span v-if="+flag===3">{{ scope.row.suit_num || 0 }}</span>
          <a v-else rel="noopener noreferrer" @click="editMainGroupProduct(scope.row)">{{ scope.row.suit_num }}</a>
        </template>
        <!-- 销售数量 -->
        <template slot="give_away_num" slot-scope="scope">
          <span>{{ scope.row.give_away_num || 0 }}</span>
        </template>
        <template slot="suit_name" slot-scope="slotProps">
          <div v-if="slotProps.row.suit_name">
            <el-popover :ref="'popover' + slotProps.row.guid" placement="bottom-start" width="800" trigger="hover">
              <div style="" >
                <el-table
                  :data="slotProps.row['gift_goods_suit_detail_list']"
                  header-cell-class-name="headerstyle2"
                  class="tableStyle2"
                  border
                  fit
                  stripe
                  highlight-current-row
                  height="140px"
                  style="width: 100%;">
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
                    width="100"
                    label="品牌"/>
                  <el-table-column
                    width="80"
                    prop="goods_type_name"
                    label="类型"/>
                  <el-table-column
                    v-if="isCanShowPrice"
                    width="80"
                    prop="cost_price"
                    label="成本价"/>
                  <el-table-column
                    v-if="isCanShowPrice"
                    width="80"
                    prop="goods_type_name"
                    label="税前价"/>
                  <el-table-column
                    prop="num"
                    align="right"
                    width="80"
                    label="搭配数量"/>
                </el-table>
              </div>
              <span v-show="slotProps.row.suit_name" slot="reference" class="primarycolor cp">{{ slotProps.row.suit_name }}</span>
            </el-popover>
          </div>
        </template>
        <!-- 赠送优先级 -->
        <template slot="sort" slot-scope="scope">
          <span v-if="+flag===3 || !flag || fromPath=='list'">{{ scope.row.sort }}</span>

          <el-form-item v-else ref="sort" :prop="'list.'+scope.index+'.sort'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :step="1" :precision="0" :min="0" v-trim v-model="scope.row.sort" :controls="false" step-strictly class="text-right w100" size="mini" placeholder="请输入" @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 活动库存 -->
        <template slot="promotion_stock" slot-scope="scope">
          <span v-if="+flag===3 || !flag || fromPath=='list'">{{ scope.row.promotion_stock }}</span>

          <el-form-item v-else ref="promotion_stock" :prop="'list.'+scope.index+'.promotion_stock'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number :step="1" :precision="0" :min="0" v-trim v-model="scope.row.promotion_stock" :controls="false" step-strictly class="text-right w100" size="mini" placeholder="请输入" @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 退出活动时间 -->
        <template slot="quit_time" slot-scope="scope">
          <span>{{ scope.row.quit_time }}</span>
        </template>
      </CommonTable>
    </el-form>
    <Recombination
      ref="mainGroupRecombination"
      :icon-flag="false"
      top="2vh"
      width="1200"
      height="620"
      title="添加赠品套装"
      @handleBeforeClose="handleBeforeClose"
    >
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <GroupProduct v-if="mainGroupDialogVisible" :obj-data="skuDetailData" flag="2" type="4" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat" />
        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
import ListApis from '@/api/activitySetpriceManagement/activityManagementList.js'
import { mapGetters, mapMutations } from 'vuex'
import {
  GetUserListField
} from '@/api/erpCommon'
import {
  parseTime,
  amountFormat,
  deepClone,
  addClac,
  debounce,
  number_format
} from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import ActivityProductList from '../ActivityProductList'
import Recombination from '@/components/Recombination'
import GroupProduct from '../GroupProduct' // 主商品套装
import '@/styles/activitySetpriceManagement/index.scss'

export default {
  name: 'GiftProGroup',
  components: {
    CommonTable,
    ActivityProductList,
    Recombination,
    GroupProduct
  },
  directives: {
  },
  props: {
    // 是否可以支持右键操作
    isCanRightOpr: {
      type: Boolean
    },
    fromPath: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      flag: this.$route.query.type, // 1 新增 2 修改 3 查看
      objData: {},
      recombinationShow: false,
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false,
      listData: {
        fieldConf: {},
        total: 0
      },
      list: [],
      total: 0,
      fieldConf: {},
      mainGroupDialogVisible: false,
      skuDetailData: {},
      formData: {}
    }
  },
  computed: {
    ...mapGetters(['productTabObj', 'msGiftGroupProduct']),
    isCanShowPrice() {
      return this.checkPermissionByMeta('sqcostCheck', this.$route.meta.page_functions) == '9' || sessionStorage.getItem('isActivityAudit') > 0
    }

  },
  watch: {
    listData: {
      handler: function(newVal, oldVal) {
        if (newVal && 'fieldConf' in newVal) {
          this.$nextTick(() => {
            const { total, fieldConf } = newVal
            this.total = total
            this.fieldConf = fieldConf
          })
        }
      },
      immediate: true,
      deep: true
    },
    productTabObj: {
      handler: function(newVal, oldVal) {
        if (newVal && 'gift_goods_suit_list' in newVal && newVal !== oldVal) {
          console.log('newValnewValnewValnewVal', newVal)
          let _ = [], { gift_goods_suit_list } = newVal
          const guid = gift_goods_suit_list[0].guid
          const list = (this.formData['list'] && this.formData['list'].length > 0) ? [...this.formData['list']] : []
          // 判断是否含有相同的guid
          const isHasSameGuidObj = list.find(item => item.guid === guid)
          if (!isHasSameGuidObj) {
            _ = [...list, ...gift_goods_suit_list].map((item, index) => {
              item['guid'] = index
              return item
            })
          } else {
            _ = list.reduce((pre, cur) => {
              if (cur.guid === guid) {
                const obj = Object.assign(cur, gift_goods_suit_list[0])
                pre.push(obj)
              } else {
                pre.push(cur)
              }
              return pre
            }, [])
            console.log('______', _)
          }

          this.$set(this.formData, 'list', _)
          this.setMsGiftGroupProduct(_)
        }
      },
      immediate: true,
      deep: true
    },
    msGiftGroupProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          // let arr = this.fromPath === 'list' ? newVal.filter(item=>+item.quit_flag!==1):newVal;
          const arr = newVal
          const list = arr.map((item, index) => {
            item['guid'] = index
            return item
          })
          this.$set(this.formData, 'list', list)
          this.$nextTick(() => {
            this.$refs['tableContainer'].doLayout()
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getGiftGroupHeaderMenu()
    this.$nextTick(() => {
      this.$refs['tableContainer'] && this.$refs['tableContainer'].doLayout()
    })
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    ...mapMutations({
      setMsGiftGroupProduct: 'SET_MS_GIFT_GROUP_PRODUCT',
      setTabProductSelected: 'SET_TAB_PRODUCT_SELECTED',
      setMsGiftProductSku: 'SET_MS_GIFT_GROUP_PRODUCT_SKU'
    }),
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        column.property === 'sort' || column.property === 'promotion_stock'
      ) {
        return 'inputCell'
      }
    },
    // 批量修改库存数量
    handleMultipleEditStockNum() {
      this.$prompt('批量设置活动库存', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: async(action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const promises = []
            for (const item of this.formData.list) {
              promises.push(new Promise(resolve => {
                setTimeout(() => {
                  this.$set(item, 'promotion_stock', instance.inputValue)
                  resolve(true)
                })
              }))
            }
            await Promise.all(promises)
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
    /**
         * @description: 关闭
         * @param {type}
         * @return {type}
         */
    handleBeforeClose() {
      this.recombinationShow = false
      this.skuDetailData = {}
      this.setMsGiftProductSku([])
    },
    cellMouseEnter(childProp) {
      const { row, column, cell } = childProp
      this.$refs['popover' + row.guid].showPopper = true
    },
    cellMouseLeave(childProp) {
      const { row, column, cell } = childProp
      this.$refs['popover' + row.guid].showPopper = false
    },
    /**
         * @description: 获取赠品套装表头
         * @param {*}
         * @return {*}
         */
    getGiftGroupHeaderMenu() {
      GetUserListField({ function_method: 'ERPAssistant.Api.Controllers.PromotionApplyController.GetGiftSuiteProductList' }).then(response => {
        if (response.data.res_status_code == 0) {
          const field_list = response.data.res_content.field_list
          this.$set(this.listData, 'fieldConf', { field_list })

          const delObj = {
            width: 40,
            sort: 0,
            name: '',
            code: 'del_btn'
          }

          const oprObj = {
            width: 80,
            sort: 20,
            name: '操作',
            code: 'operation',
            textAlign: 'center'
          }
          const tchdobj = {
            sort: 10,
            width: 90,
            name: '退出活动时间',
            code: 'quit_time'
          }
          const xsslObj = {
            width: 80,
            sort: 9,
            name: '已送数量',
            code: 'give_away_num',
            textAlign: 'right'
          };
          (this.fromPath !== 'list' && +this.flag !== 3) && this.pushField(delObj);
          (this.fromPath !== 'list' && +this.flag === 3) && this.pushField(tchdobj) // 编辑 且不是从列表来的 显示退出活动时间
          this.fromPath === 'list' && this.pushField(oprObj);
          (this.fromPath === 'list' || +this.flag === 3) && this.pushField(xsslObj)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
         * @description: 假删除参加活动的商品
         * @param {*} row
         * @return {*}
         */
    listRowDel(row) {
      const list = this.formData['list'].filter(item => item.guid !== row.guid)
      this.$set(this.formData, 'list', list)
      this.setMsGiftGroupProduct(list)
      // this.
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
      obj['type'] = 4
      obj['data'] = cpData
      this.setTabProductSelected(obj)
    },
    /**
         * @description: 退出活动
         * @param {*}
         * @return {*}
         */
    exitActivity(row) {
      const commonTable = this.$refs.tableContainer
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
              type: 4 // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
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
                this.$emit('getCurrentList', 4)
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
         * @description: 编辑赠品套装
         * @param {*}
         * @return {*}
         */
    editMainGroupProduct(row) {
      this.$refs.mainGroupRecombination.handleOpenDialog()
      this.mainFlag = 2
      console.log('row', row)
      this.skuDetailData = row
      this.mainGroupDialogVisible = true
    },
    getGoodsData() {},
    /**
         * @description: 取消按钮关闭模态框
         * @param {type}
         * @return {type}
         */
    handleCloseThat(val) {
      console.log('val', val)
      const { ref } = val
      this.$refs[ref].handleClose()
      this.mainGroupDialogVisible = false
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
  destroyed() {} // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
.multiple-wrapper {
  position: absolute;
  top: -55px;
  right: 0;
}
/deep/.el-tabs .el-tabs__content {
    overflow: visible;
}
</style>
