<template>
  <div>
    <el-dialog :title="'选择' + typeName" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="750px" top="10vh">
      <div :class="queryType === 998?'flex-special':''" class="filter-container">
        <template v-if="queryType !== 998 ">
          <span v-if="queryType === 1 ">
            <el-input
              v-trim
              v-model="listQuery[queryName1]"
              :placeholder="'请输入' + queryName1Dsc"
              clearable
              filterable
              class="filter-item"
              style="width:40%"
              @keyup.enter.native="handleFilter"
              @change="handleFilter" />
            <el-input
              v-trim
              v-model="listQuery[queryName2]"
              :placeholder="'请输入' + queryName2Dsc"
              clearable
              filterable
              class="filter-item"
              style="width:40%"
              @keyup.enter.native="handleFilter"
              @change="handleFilter" /></span>
          <span v-else>
            <el-input
              v-trim
              v-model="listQuery.name"
              :placeholder="'请输入' + typeName"
              clearable
              filterable
              class="filter-item"
              style="width:83%"
              @keyup.enter.native="handleFilter"
              @change="handleFilter" />
          </span>

          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter()"/>
        </template>
        <el-button v-waves :type="selectedList.length>0? 'primary':'info'" class="filter-item" @click="handleSave()">确定</el-button>
      </div>
      <div class="flex_between_start">
        <div class="flexCont pd10">
          <div class="simpleGreen">
            <span>请选择{{ typeName }}</span>
            <span class="fr cp" @click="handleCheckedAll">全选</span>
          </div>
          <div class="mg_10_0">
            <div v-for="item in list" :key="item.code" class="flexItem flex_between_center pd0_10" @click="handleClick(item)">
              <span :class="item.selected ? 'simpleGreen':''" style="white-space:nowrap">{{ item.name }}</span><i v-if="item.selected" class="el-icon-check fr fz-ll"></i>
            </div>
          </div>
          <pagination v-show="total>0" :total="total" :pager-count="5" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" small layout="prev, pager, next,sizes" @pagination="getList" />
        </div>
        <div class="flexCont pd10">
          <div class="simpleGreen">
            <span>已选择{{ selectedList.length }}个</span>
            <span class="fr cp" @click="handleClear">清空</span>
          </div>
          <div class="mg_10_0">
            <div v-for="(item,index) in selectedList" :key="item.code" class="flexItem flex_between_center pd0_10">
              <span class="simpleGreen nowrap" >{{ item.name }}</span><i class="el-icon-close fr fz-ll" @click="delCheckInfo(index)"></i>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Api from '@/api/brandTarget/brandCheckList'
import ApiCommon from '@/api/brandTarget/common'
import { GetBaseData } from '@/api/common'
import {
  GetBcstGoodsSalesGroupDetailList,
  GetBcstChannelBrandDetailList,
  GetBcstChannelDetailList,
  GetGroupPageList,
  GetBcstGoodsSalesChannelDetailList
} from '@/api/brandTarget/goodsSalesStatistics.js'

import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'CheckList',
  components: { Pagination },
  directives: { waves },
  props: {
    typeName: {
      type: String
    },
    // 外部组员已选择list
    groupList: {
      type: Array,
      default: () => {
        return []
      }
    },
    // 方法名
    funcName: {
      type: String
    },
    selectId: {
      type: [String, Number]
    },
    selectName: {
      type: [String, Number]
    },
    parentQuery: {
      type: Object,
      default: () => {}
    },
    // 查询列表返回字段是否有code、name
    hasCode: {
      type: [String, Number]
    },
    // 商品查询需要通过名称和旺店通编码进行查询
    queryType: {
      type: Number,
      default: 0
    },
    queryName1: {
      type: String,
      default: ''
    },
    queryName1Dsc: {
      type: String,
      default: ''
    },
    queryName2: {
      type: String,
      default: ''
    },
    queryName2Dsc: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 10,
        page_no: 1,
        name: ''

      },
      list: [],
      selectedList: [],
      dialogVisible: false
    }
  },
  watch: {

  },
  methods: {
    handleOpen() {
      this.dialogVisible = true
      this.selectedList = []
      this.reverseSelectList()
      this.listQuery.page_size = 10
      this.listQuery.page_no = 1
      this.listQuery.name = ''
      this.$set(this.listQuery, this.queryName1, '')
      this.$set(this.listQuery, this.queryName2, '')
      this.getList()
    },
    // 组员
    getPeopleList() {
      Api.GetGroupPersonPageList(this.listQuery).then(res => {
        this.resData(res)
      })
    },
    // 店铺
    getShopList() {
      Api.GetGroupShopPageList(this.listQuery).then(res => {
        this.resData(res)
      })
    },
    getChanneListSpending() {
      GetBaseData({
        codetypes:
          'ap_channel_marketing_board'
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content.ap_channel_marketing_board
          this.total = 0
          this.handleComparison(data)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 达成统计详情渠道
    getChanneList() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      ApiCommon.GetRealChanneForTargetOrActualList(listQuery).then(res => {
        this.resData(res)
      })
    },
    // 达成统计详情品牌
    // getBrandList() {
    //   const listQuery = { ...this.listQuery, ...this.parentQuery }
    //   ApiCommon.GetBrandList(listQuery).then(res => {
    //     this.resData(res)
    //   })
    // },
    // 达成统计详情红人
    getCelebrityList() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      ApiCommon.GetCelebrityList(listQuery).then(res => {
        this.resData(res)
      })
    },
    // 达成统计详情小组/人员
    getBcstSalesUnit() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      ApiCommon.GetBcstSalesUnit(listQuery).then(res => {
        this.resData(res)
      })
    },

    // 销售统计详情(小组) 组名/组长
    // 注：这里并不是一个公共的接口
    GetGroupList() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      GetBcstGoodsSalesGroupDetailList(listQuery).then(res => {
        this.resData(res)
      })
    },

    // 组名/组长
    GetGroupName() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      GetGroupPageList(listQuery).then(res => {
        this.resData(res)
      })
    },

    /**
     *
     *  商品销售统计 => 详情渠道销售统计 => 下拉
     */

    GetBcstGoodsSalesChannelDetailList() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      GetBcstGoodsSalesChannelDetailList(listQuery).then(res => {
        this.resData(res)
      })
    },

    /**
     *  商品
     *  渠道达成统计 => 详情品牌达成统计 => 详情 商品销售统计
     */

    GetGoodsList() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      GetBcstChannelBrandDetailList(listQuery).then(res => {
        this.resData(res)
      })
    },

    /**
     *  商品
     *  渠道达成统计   => 详情 商品销售统计
     */

    GetBcstChannelDetailList() {
      const listQuery = { ...this.listQuery, ...this.parentQuery }
      GetBcstChannelDetailList(listQuery).then(res => {
        this.resData(res)
      })
    },

    // 品牌
    getBrandList() {
      const param = {
        brandName: this.listQuery.name
      }
      ApiCommon.GetAPBrandLabel(param).then(res => {
        if (+res.data.res_status_code === 0) {
          this.handleComparison(res.data.res_content)
        }
      })
    },
    // 渠道
    getChannelList() {
      Api.GetBcstRealChannelPageList(this.listQuery).then(res => {
        this.resData(res)
      })
    },
    // 红人
    getCelebList() {
      Api.GetBcstCelebrityPageList(this.listQuery).then(res => {
        this.resData(res)
      })
    },
    // 返回信息
    resData(res) {
      if (res.data.res_status_code == 0) {
        const data = res.data.res_content.data_list
        this.total = res.data.res_content.total_count || 0
        this.handleComparison(data)
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.$options.methods[this.funcName].bind(this)()
    },
    unique(arr1) {
      const res = new Map()
      return arr1.filter((a) => !res.has(a.code) && res.set(a.code, 1))
    },
    // 转化为code和name
    reverseSelectList() {
      const list = JSON.parse(JSON.stringify(this.groupList))
      if (list && list.length > 0) {
        list.forEach(item => {
          this.selectedList.push({
            code: item[this.selectId],
            name: item[this.selectName]
          })
        })
      }
    },
    // 刷新列表时与选中列表对比，选中左侧列表
    handleComparison(data) {
      data.forEach(item => {
        this.$set(item, 'selected', false)
      })
      if (this.hasCode) {
        this.list = data
      } else {
        this.list = data.map(item => {
          return {
            code: item[this.selectId],
            name: item[this.selectName]
          }
        })
      }
      this.selectedList.forEach(a => {
        this.list.forEach(b => {
          if (a.code == b.code) {
            this.$set(b, 'selected', true)
          }
        })
      })
    },
    // 取消、选中事件
    handleClick(item) {
      if (item.selected) {
        this.$set(item, 'selected', false)
        this.selectedList.forEach((a, index) => {
          if (a.code == item.code) {
            this.selectedList.splice(index, 1)
          }
        })
      } else {
        this.$set(item, 'selected', true)
        this.selectedList.push(item)
      }
      this.selectedList = this.unique(this.selectedList)
    },
    // 全选
    handleCheckedAll() {
      this.list.forEach(item => {
        this.$set(item, 'selected', true)
        this.selectedList.push(item)
      })
      this.selectedList = this.unique(this.selectedList)
    },
    // 清空
    handleClear() {
      this.selectedList = []
      this.handleFilter()
    },
    // 选中list删除
    delCheckInfo(index) {
      this.selectedList.splice(index, 1)
    },
    // 保存选中list 传到父组件
    handleSave() {
      const list = []
      this.selectedList.forEach(item => {
        var obj = {}
        obj[this.selectId] = item.code
        obj[this.selectName] = item.name
        list.push(obj)
      })
      this.$emit('handleUpdateList', list)
      this.dialogVisible = false
    }
  }
}
</script>
<style lang="scss" scoped>
.flexCont{
  flex:1;
  border: 1px solid #DCDFE6;
  height: 360px;
  overflow-y: auto;
}
.flexCont:first-child{
  margin-right: 10px;
}
.flexItem{
  height: 28px;
  line-height: 28px;
}
.flexItem:nth-child(odd){
  background-color: #f3f3f3;
}
/deep/.flexCont {
  .el-dialog__header {
    padding: 0;
  }
  .el-dialog__body {
    padding: 0;
  }
  .el-table .sort-caret.descending {
    border-top-color: #d0d0d0;
  }
  .el-table .sort-caret.ascending {
    border-bottom-color: #d0d0d0;
  }
  .el-table {
    border: 1px solid #e0e0e0;
  }
  .el-table__row--striped {
    background-color: #ffffff;
  }
  .el-table--striped .el-table__body tr.el-table__row--striped td {
    background: #ffffff;
  }
  .el-table tr {
    background-color: #f3f3f3;
  }
  .el-table tr .el-table__body tr.el-table__row--striped td {
    background: #f3f3f3;
  }
  .pagination-container {
    background-color: #fff;
    padding: 0 !important;
    .el-pagination {
      padding: 0 !important;
    }
    li {
      margin-right: 3px;
    }
    .el-pagination.is-background.el-pagination--small .btn-prev,
    .el-pagination.is-background.el-pagination--small .btn-next,
    .el-pagination.is-background.el-pagination--small .el-pager li {
      margin-right: 3px;
      border: 1px solid #eee;
      width: 20px;
      height: 20px;
      line-height: 20px;
    }
    .el-pagination .el-select .el-input {
      width: 60px;
      margin: 0;
    }
    .el-pagination .el-select .el-input .el-input__inner {
      padding: 0;
      border-radius: 3px;
      line-height: 20px;
      height: 20px;
    }
    .el-pagination .el-select .el-input__suffix {
      display: none;
    }
  }
}
.nowrap{
  white-space:nowrap
}
.flex-special{
  display:flex;
  justify-content:end
}
</style>
