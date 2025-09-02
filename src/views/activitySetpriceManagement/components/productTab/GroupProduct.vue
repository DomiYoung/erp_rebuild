<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2024-08-20 16:29:24
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\productTab\giftProduct.vue
-->
<template>
  <div class="">
    <el-form ref="formData" :model="formData" style="position: relative;">
      <div v-if="flag!=3 && fromPath!='list'" class="multiple-wrapper">
        <el-button :disabled="formData.list.length===0" icon="el-icon-edit" @click="handleMultipleEditStockNum">批量设置活动库存</el-button>
      </div>
      <CommonTable
        ref="giftProductTable"
        :table-class-name="+flag !== 3?'tableStyle3':'tableStyle2'"
        :cell-class-name="(+flag === 3 || fromPath === 'list')?'':cellClassName"
        :list="formData.list"
        :total="total"
        :selection="!flag?true:false"
        :field-conf="fieldConf"
        :height="'32vh'"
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
        <!-- 赠送数量 -->
        <template slot="num" slot-scope="scope">
          <span v-if="+flag===3 || !flag || fromPath=='list'">{{ scope.row.num }}</span>
          <el-form-item v-else ref="num" :prop="'list.'+scope.index+'.num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">

            <el-input-number
              v-trim
              :step="1"
              :precision="0"
              :min="0"
              v-model="scope.row.num"
              :controls="false"
              class="text-right w100"
              size="mini"
              step-strictly 
placeholder="请输入"
              @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 赠送优先级 -->
        <template slot="sort" slot-scope="scope">
          <span v-if="+flag===3 || !flag || fromPath=='list'" >{{ scope.row.sort }}</span>
          <el-form-item v-else ref="sort" :prop="'list.'+scope.index+'.sort'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">

            <el-input-number
              v-trim
              :step="1"
              :precision="0"
              :min="0"
              v-model="scope.row.sort"
              :controls="false"
              class="text-right w100"
              size="mini"
              step-strictly 
placeholder="请输入"
              @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 活动库存 -->
        <template slot="promotion_stock" slot-scope="scope">
          <span v-if="+flag===3 || !flag || fromPath=='list'">{{ scope.row.promotion_stock }}</span>

          <el-form-item v-else ref="promotion_stock" :prop="'list.'+scope.index+'.promotion_stock'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
            <el-input-number
              v-trim
              :step="1"
              :precision="0"
              :min="0"
              v-model="scope.row.promotion_stock"
              :controls="false"
              class="text-right w100"
              size="mini"
              step-strictly 
placeholder="请输入"
              @focus="focus($event)"/>
          </el-form-item>
        </template>
        <!-- 退出活动时间 -->
        <template slot="quit_time" slot-scope="scope">
          <span>{{ scope.row.quit_time }}</span>
        </template>
        <!-- 操作 -->
        <template slot-scope="scope" slot="operation">
          <el-button round plain @click.prevent="exitActivity( scope.row )">退出</el-button>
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
  </div>
</template>

<script>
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
import CommonTable from '@/components/CommonTable'
import ActivityProductList from '../ActivityProductList'
import '@/styles/activitySetpriceManagement/index.scss'
import ListApis from '@/api/activitySetpriceManagement/activityManagementList.js'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'GiftProduct',
  components: {
    CommonTable,
    ActivityProductList
  },
  directives: {
  },
  props: {
    // 是否可以支持右键操作
    isCanRightOpr: {
      type: Boolean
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
      listData: {
        fieldConf: {},
        list: [],
        total: 0
      },
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false,
      formData: {}
    }
  },
  computed: {
    ...mapGetters(['msGiftProduct']),
    isCanShowPrice() {
      return this.checkPermissionByMeta('sqcostCheck', this.$route.meta.page_functions) == '9' || sessionStorage.getItem('isActivityAudit') > 0
    },
    isDisabledMultipleSetting() {
      return !this.formData || !this.formData.list || (this.formData.list && this.formData.list.length === 0)
    }
  },
  watch: {
    msGiftProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          // 是列表和创建状态
          // let arr = this.fromPath === 'list' ? newVal.filter(item=>+item.quit_flag!==1):newVal;
          const arr = newVal
          const list = arr.map(item => {
            item['guid'] = item['goods_no'] + '_' + item['goods_type']
            return item
          })
          this.$set(this.formData, 'list', list)
          this.$nextTick(() => {
            this.$refs['giftProductTable'].doLayout()
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // 新增时，单品促销、满送调取获取主商品表头接口
    this.getGiftHeaderMenu()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.$nextTick(() => {
      this.$refs['giftProductTable'] && this.$refs['giftProductTable'].doLayout()
    })
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    ...mapMutations({
      setMainGroupProduct: 'SET_MAIN_GROUP_PRODUCT',
      setTabProductSelected: 'SET_TAB_PRODUCT_SELECTED',
      setMsGiftProduct: 'SET_MS_GIFT_PRODUCT'
    }),
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        column.property === 'sort' || column.property === 'promotion_stock' || column.property === 'num'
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
         * @description: 查看商品参与活动
         * @param {*} childProps
         * @return {*}
         */
    gotoProductPage(childProps) {
      const { row, column, event } = childProps
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
      this.detailId = row.id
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
         * @description: 获取赠品
         * @param {*}
         * @return {*}
         */
    getGiftHeaderMenu() {
      GetUserListField({ function_method: 'ERPAssistant.Api.Controllers.PromotionApplyController.GetGiftProductList' }).then(response => {
        if (response.data.res_status_code == 0) {
          const field_list = response.data.res_content.field_list
          this.$set(this, 'fieldConf', { field_list })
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

          const xsslObj = {
            width: 80,
            sort: 12,
            name: '已送数量',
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
          this.isCanShowPrice && this.pushField(sqj);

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
        const fieldConf = this.fieldConf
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

        this.$set(this, 'fieldConf', { field_list: _cpFieldList })
      })
    },
    /**
         * @description: 假删除参加活动的商品
         * @param {*} row
         * @return {*}
         */
    listRowDel(row) {
      const _list = this.formData['list'].filter(item => item.guid !== row.guid)
      this.setMsGiftProduct(_list)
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
      obj['type'] = 3
      obj['data'] = cpData
      this.setTabProductSelected(obj)
    },
    /**
         * @description: 退出活动
         * @param {*}
         * @return {*}
         */
    exitActivity(row) {
      const commonTable = this.$refs.giftProductTable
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
              type: 3 // 1 主商品 2 主商品套装 3 赠品 4 赠品套装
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
                this.$emit('getCurrentList', 3)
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
.multiple-wrapper {
    position: absolute;
    top: -55px;
    right: 0;
}
/deep/.el-tabs .el-tabs__content {
    overflow: visible;
}
</style>
