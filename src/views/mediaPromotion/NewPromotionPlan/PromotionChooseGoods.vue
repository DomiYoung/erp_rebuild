<template>
  <!-- // 选择商品 todo 克帅 -->
  <div>
    <el-drawer
      :visible.sync="drawer"
      :append-to-body="true"
      title="选择商品"
      size="35%"
      direction="rtl"
    >
      <div v-loading="loading" class="contain allmeadia">
        <div v-if="disGoodFlag === 1" class="top flex_inherit_center">
          <div>
            <div v-if="selectedList.length > 0">
              <span class="mr20 fz-s">已选<span>{{ selectedList.length }}</span>商品</span>
              <span class="c67 fz-s" @click="handleClear">清空</span>
            </div>
          </div>
          <div>
            <el-input v-trim v-model="listQuery.product_name" placeholder="输入关键字搜索商品" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          </div>
        </div>
        <div class="bom">
          <div v-for="item in list" :key="item.goods_id" class="bomitem">
            <el-row>
              <el-col :span="14" :class="{active:item.selected}">
                <span class="fz-m">{{ item.goods_name+`【${item.wdt_spec_no}】` }}</span>
              </el-col>
              <el-col :span="8" :offset="2" class="btn">
                <el-button v-waves v-if="activeRow.has_link>0&&item.selected && disGoodFlag != 1 && !item.is_daihuo_good" class="filter-item" @click="setDaihuoGoods(item)">设为带货商品</el-button>
                <span v-if="activeRow.has_link>0&&item.selected && disGoodFlag != 1 && item.is_daihuo_good" class="filter-item bluepro fz-s" style="padding:8px 16px">已设为带货商品</span>
                <el-button v-waves :type="item.selected ? 'primary':''" class="filter-item" @click="handleChange(item)">{{ item.selected ? '取消选择':'选择' }}</el-button>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>
      <Pagination v-if="disGoodFlag === 1" v-show="total>0" :small="true" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </el-drawer>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/newPromotionPlan'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'PromotionChooseGoods',
  directives: { waves },
  components: {
    Pagination
  },
  props: {
    project_id: {
      type: [String, Number, Object],
      default: null
    },
    record_id: {
      type: [String, Number, Object],
      default: null
    }, // 单条记录的id
    disGoodFlag: {
      type: Number
    }, // 区分父级点击或者子级点击
    indexSon: {
      type: [Number, Object],
      default: null
    },
    // 记录内层index
    aiIndex: {
      type: [Number, Object],
      default: null
    },
    // 由外面传递过来得list
    passList: {
      type: Array,
      default: () => {
        return []
      }
    },
    allGoodsList: {
      type: Array,
      default: () => {
        return []
      }
    },
    //! 传入下方选择的list过来数据用于判断上面取消选择时候
    parentBomList: {
      type: Array,
      default: () => {
        return []
      }
    },
    //! 传入直播的list过来的数据用于判断上面取消选择时候
    liveBomList: {
      type: Array,
      default: () => {
        return []
      }
    },
    activeRow: {
      type: Object,
      default: () => {
        return {}
      }
    },
    formData: {
      type: Object,
      default: () => {
        return {}
      }
    },
    promotionType: {
      type: [Number, String],
      default: null
    }
  },
  data() {
    return {
      drawer: false,
      loading: false,
      listQuery: {
        page_size: 20,
        page_no: 1,
        brand_code:'',
        project_id: null, // 推广id
        record_id: null // 记录id,当前单条的id
      },
      total: 0,
      list: [], // 全部红人列表
      selectedList: [], // 已选红人list
      daihuoList: [], // 带货商品list
      biz_customer_id: '',
      pay_company_name: ''
    }
  },
  watch: {
    drawer(newValue, oldValue) {
      if (newValue) {
        this.selectedList = []
        this.daihuoList = []
        this.daihuoList = this.allGoodsList.filter(item => item.wdt_spec_no === this.activeRow.daihuo_goods_no)
        this.selectedList = JSON.parse(JSON.stringify(this.passList))

        if (this.disGoodFlag === 1) {
          this.listQuery.project_id = this.project_id
          this.listQuery.record_id = this.record_id
          this.listQuery.brand_code = this.formData.brand_code
          this.handleFilter()
        } else {
          const data = JSON.parse(JSON.stringify(this.allGoodsList))
          data.forEach(item => {
            this.$set(item, 'selected', 0)
            this.$set(item, 'is_daihuo_good', 0)
          })
          // console.log(data)
          this.list = data
          this.handleComparison() // 比对，把已经选择得选上；
        }
      }
    },
    selectedList: {
      handler(newValue, oldValue) {
        if (newValue) {
          if (newValue.length < 1) {
            this.biz_customer_id = ''
            this.pay_company_name = ''
          } else {
            this.biz_customer_id = this.formData.biz_customer_id
            this.pay_company_name = this.formData.pay_company_name
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    handleOpen() {
      this.drawer = true
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 搜索
    getList() {
      this.loading = true
      Api.GetPromoteProduct(this.listQuery).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          // 遍历添加selected,is_daihuo_good,默认都是0
          data.forEach(item => {
            this.$set(item, 'selected', 0)
            this.$set(item, 'is_daihuo_good', 0)
          })
          this.list = data
          this.handleComparison() // 比对，把已经选择得选上；
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 比对得方法
    handleComparison() {
      this.selectedList.forEach(item => {
        this.list.forEach(a => {
          if (item.goods_id === a.goods_id) {
            this.$set(a, 'selected', 1)
          }
        })
      })
      this.daihuoList.forEach(item => {
        this.list.forEach(a => {
          if (item.goods_id === a.goods_id) {
            this.$set(a, 'is_daihuo_good', 1)
          }
        })
      })
    },
    // 添加选中
    handleChange(item) {
      if (item.selected === 1) {
        //! 操作父级的取消选择需要判断子级有没有选择，如果有选择，则需要提示去掉选择，否则可以进行选择
        if (this.disGoodFlag === 1) {
          let arr = []
          const parentBomList = JSON.parse(JSON.stringify(this.parentBomList))
          // 将所有的子级选择的goods_id取出来包括一般推广和直播两种形式
          parentBomList.forEach(item => {
            item.common_record.forEach(a => {
              a.record_product.forEach(b => {
                arr.push(b.goods_id)
              })
            })
          })
          const liveBomList = JSON.parse(JSON.stringify(this.liveBomList))
          // console.log(liveBomList)
          liveBomList.forEach(item => {
            item.live_record_product.forEach(a => {
              arr.push(a.goods_id)
            })
          })
          // 取消重复的arr
          arr = [...new Set(arr)]
          // 判断当前取消的项如果子级有选择则提示
          if (arr.indexOf(item.goods_id) != -1) {
            return this.$message({
              type: 'error',
              message: '该选项在下方列表商品选项中有选择,请先取消下方列表中选择再进行操作！'
            })
          }
        }
        this.$set(item, 'selected', 0)
        this.$set(item, 'is_daihuo_good', 0)
        this.$emit('getDaihuoGood', JSON.parse(JSON.stringify(this.daihuoList)), this.indexSon, this.aiIndex)
        // 应该是根据id查找删除
        this.selectedList.forEach((a, index) => {
          if (item.goods_id === a.goods_id) {
            this.selectedList.splice(index, 1)
          }
        })
      } else {
        if (this.disGoodFlag === 1) {
          // 必须选择付款主体相同的商品
          if (!this.biz_customer_id) this.biz_customer_id = item.biz_customer_id
          if (!this.pay_company_name) this.pay_company_name = item.pay_company_name
          if (item.biz_customer_id != this.biz_customer_id) {
            return this.$message({
              type: 'error',
              message: '该商品与已选商品的公司主体不一致，无法选取!'
            })
          }
          this.$emit('getPayCompany', { biz_customer_id: this.biz_customer_id, pay_company_name: this.pay_company_name })
        }
        this.$set(item, 'selected', 1)
        this.$set(item, 'is_daihuo_good', 0)
        this.selectedList.push(item)
      }
      // 更新外侧父组件的信息
      if (this.disGoodFlag === 1) {
        this.$emit('handleUpdateGoodList', JSON.parse(JSON.stringify(this.selectedList)))
      } else {
        // 更新外侧子组件的信息
        this.$emit('handleUpdateSonList', JSON.parse(JSON.stringify(this.selectedList)), this.indexSon, this.aiIndex)
      }
    },
    /**
     * 设为带货商品, 仅一般推广且是挂链，选择商品后可设置带货商品
     */
    setDaihuoGoods(item) {
      this.$set(item, 'is_daihuo_good', 1)
      this.list.forEach(r => {
        if (r.goods_id !== item.goods_id) {
          this.$set(r, 'is_daihuo_good', 0)
        }
      })
      this.daihuoList = this.list.filter(d => d.is_daihuo_good)
      this.$emit('getDaihuoGood', JSON.parse(JSON.stringify(this.daihuoList)), this.indexSon, this.aiIndex)
    },
    // 点击清空按钮清空所有选中得状态
    handleClear() {
      if (this.disGoodFlag === 1) {
        //! 操作父级的取消选择需要判断子级有没有选择，如果有选择，则需要提示去掉选择，否则可以进行选择
        let arr = []
        let res = false
        const parentBomList = JSON.parse(JSON.stringify(this.parentBomList))
        // 将所有的子级选择的goods_id取出来包括一般推广和直播两种形式
        parentBomList.forEach(item => {
          item.common_record.forEach(a => {
            a.record_product.forEach(b => {
              arr.push(b.goods_id)
            })
          })
        })
        const liveBomList = JSON.parse(JSON.stringify(this.liveBomList))
        // console.log(liveBomList)
        liveBomList.forEach(item => {
          item.live_record_product.forEach(a => {
            arr.push(a.goods_id)
          })
        })
        // 取消重复的arr
        arr = [...new Set(arr)]
        res = this.selectedList.find(s => arr.indexOf(s.goods_id) != -1)
        if (res) {
          return this.$message({
            type: 'error',
            message: '该选项在下方列表商品选项中有选择,请先取消下方列表中选择再进行操作！'
          })
        }
      }
      this.selectedList = []
      this.handleFilter()
      if (this.disGoodFlag === 1) {
        this.$emit('handleUpdateGoodList', JSON.parse(JSON.stringify(this.selectedList)))
      } else {
        // 更新外侧子组件的信息
        this.$emit('handleUpdateSonList', JSON.parse(JSON.stringify(this.selectedList)), this.indexSon, this.aiIndex)
      }
    }
  }
}
</script>

<style scoped>
    .contain{
        padding:30px 20px;
    }
    .bom{
        margin-top:20px;
        height:620px;
        overflow: auto;
    }
    .mr20{
        margin-right:20px;
    }
    .c67{
        color:#67a9f0;
        cursor: pointer;
    }
    .selected{
        text-decoration: underline;
    }
    .active{
        font-weight: 700;
        color:#333333;
    }
    .bomitem{
        margin-top:30px;
    }
    .btn{
        text-align: right;
        margin-top:0;
    }
</style>
