<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-01-11 10:54:44
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-27 17:12:06
-->
<template>
  <div>
    <div class="filter-container flex_start_center">
      <div><i class="el-icon-setting fz-28 cp" @click="openUserOptions()"></i></div>
      <div class="fz-s">
        <span>未发布：{{ noShowInfo?'***':number_format(sum_data.unpublished_cost) }}</span><br/>
        <span>已发布：{{ noShowInfo?'***':number_format(sum_data.published_cost) }}</span>
      </div>
      <div><el-button v-waves :disabled="isDisable" @click="getList('1')">今天</el-button></div>
      <el-radio-group v-model="dateRange" @change="changeTime">
        <el-radio-button label="dateWeek">周</el-radio-button>
        <el-radio-button label="dateMonth">月</el-radio-button>
      </el-radio-group>
      <el-date-picker v-trim v-show="dateRange=='dateWeek'" v-model="queryWeek" type="week" style="width:150px;vertical-align: middle;" placeholder="选择周" format="yyyy 第 WW 周" @change="getList()"/>
      <el-date-picker v-trim v-show="dateRange=='dateMonth'" v-model="queryMonth" style="width:150px;vertical-align: middle;" type="month" placeholder="选择月" @change="getList()"/>
      <el-select v-trim v-model="listQuery.brand_code" class="wth_150" placeholder="请选择品牌" clearable filterable >
        <el-option v-for="item in brandList" :key="item.code" :label="item.name" :value="item.code"/>
      </el-select>
      <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.min_cost" placeholder="推广费大于等于" class="wth_150 inputNum" clearable filterable @keyup.enter.native="getList()" />
      <el-select v-trim v-model="listQuery.has_link" clearable class="wth_150" placeholder="是否挂链" filterable>
        <el-option v-for="item in linkList" :key="item.code" :label="item.name" :value="item.code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.good_name" placeholder="商品名称" clearable class="wth_150" />
      <el-select v-trim v-model="listQuery.plateform" clearable class="wth_150" placeholder="推广平台" filterable>
        <el-option v-for="item in plateFormList" :key="item.code" :label="item.name" :value="item.code"/>
      </el-select>
      <el-select v-trim v-model="statusListQuery" multiple clearable class="wth_150" placeholder="状态" filterable>
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.user_name" placeholder="处理人" clearable class="wth_150" />
      <el-button v-waves type="primary" icon="el-icon-search" @click="getList()">搜索</el-button>
      <el-button v-waves v-if="checkPermissionByMeta('promotionBoardExport',this.$route.meta.page_functions)=='9'" :loading="exportLoading" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
    </div>
    <div v-loading="listLoading">
      <div class="flex_start_center fw">
        <div v-for="(item,index) in weeks" :key="index" class="surnitem_head">
          <div class="fz-m flex_center_center pd0_10 bold">{{ item }}</div>
        </div>
      </div>
      <div ref="redsTable" :style="{height:tableHeight+'px',overflow:'auto'}" class="flex_start_center fw" >
        <div v-for="(item,index) in list" :key="index" :class="['cp surnitem',queryWeek?'surnitem_week':'',item.date==parseTime(new Date(), '{y}-{m}-{d}')?'billboard_active':'']" @click="handleDetail(item)">
          <div class="flex_center_center pd10_0">
            <div class="fz-m flex_center_center">{{ item.date }}</div>
          </div>
          <div v-for="(a,b) in item.billboard_detil" :key="b">
            <el-tooltip v-if="(dateRange=='dateMonth'&&b<6 )|| dateRange=='dateWeek'" :content="`${ a.splice_plate }`" placement="top-start" class="billboard_detail_content">
              <p :class="a.color">
                {{ b+1 }}、{{ a.splice_plate }}
              </p>
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>
    <el-dialog v-if="dialogDetailVisible" :visible.sync="dialogDetailVisible" :append-to-body="true" width="70%" @close="dialogDetailVisible = false">
      <CommonTable
        :height="700"
        :is-show-index="true"
        :list="detailList"
        :total="total"
        :field-conf="detailfieldConf"
        :list-loading="detailListLoading">
        <template slot="work_no" slot-scope="slotProps">
          <span v-if="noShowInfo || !slotProps.row.can_watch_cost">{{ slotProps.row.work_no }}</span>
          <a v-else target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.work_no }}</a>
        </template>
        <template slot="cost" slot-scope="slotProps">
          <span>{{ noShowInfo || !slotProps.row.can_watch_cost?"***":number_format(slotProps.row.cost) }}</span>
        </template>
      </CommonTable>
    </el-dialog>
    <HeaderContextmenu
      ref="headerMenu"
      :method="fieldConf.function_method"
      @refresh="getList"
    />
  </div>
</template>
<script>
import Api from '@/api/mediaPromotion/promotionBoard'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import HeaderContextmenu from '@/components/HeaderContextmenu'
import { GetBaseData } from "@/api/common";

export default {
  name: 'PromotionBoard',
  components: { Pagination, CommonTable, HeaderContextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      statusListQuery:[],
      listQuery: {
        start_time: '',
        end_time: ''
      }, // 搜索条件
      list: [],
      weeks: [
        '星期一',
        '星期二',
        '星期三',
        '星期四',
        '星期五',
        '星期六',
        '星期日'
      ],
      dateRange: 'dateMonth',
      queryWeek: undefined,
      queryMonth: new Date(new Date().setDate(1)),
      brandList: [],
      linkList: [
        { code: '1', name: '挂链' },
        { code: '0', name: '不挂链' }
      ],
      dateList: [],
      isDisable: true, // 是否禁用今天按钮
      exportLoading: false,
      detailList: [],
      detailfieldConf: {},
      dialogDetailVisible: false,
      detailListLoading: false,
      sum_data: {},
      fieldConf: {},
      plateFormList: [],
      userOptionsList: [],
      tableHeight: 0,
      statusList:[],
      noShowInfo: checkPermissionByMeta('promotionBoardInfo', this.$route.meta.page_functions) === '9'
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  // 进入缓存组件时监听滚动事件
  activated() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  methods: {
    number_format,
    parseTime,
    checkPermissionByMeta,
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const offsetTop = this.$refs.redsTable.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      console.log('offsetTop', offsetTop)
      this.tableHeight = window.innerHeight - offsetTop
    },
    // 获取信息
    getInfo() {
      GetBaseData({
        codetypes: "celeb_promote_board_status"
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.statusList = response.data.res_content.celeb_promote_board_status;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      
      Api.GetBrandProducts().then((res) => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      Api.GetBrandPlateformDropDownList().then((res) => {
        if (res.data.res_status_code === '0') {
          this.plateFormList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList(type) {
      this.$set(this, 'list', [])
      const oDate = new Date()
      // 格式化日期
      if (type) {
        if (this.dateRange == 'dateWeek') {
          this.queryWeek = new Date(oDate.setDate(oDate.getDate() - oDate.getDay() + 1))
        } else {
          this.queryMonth = new Date(oDate.setDate(1))
        }
      }
      if (this.queryWeek || this.queryMonth) {
        if (this.dateRange == 'dateWeek') {
          this.listQuery.start_time = parseTime(this.queryWeek, '{y}-{m}-{d}')
          this.listQuery.end_time = parseTime(
            new Date(this.queryWeek.getTime() + 6 * 24 * 60 * 60 * 1000),
            '{y}-{m}-{d}'
          )
        } else {
          var year = this.queryMonth.getFullYear()
          var month = this.queryMonth.getMonth()
          this.listQuery.start_time = parseTime(this.queryMonth, '{y}-{m}-{d}')
          this.listQuery.end_time = parseTime(new Date(year, month + 1, 0), '{y}-{m}-{d}')
        }
      }
      this.listQuery.status = this.statusListQuery.length > 0 ? this.statusListQuery.join(',') : ''
      this.listLoading = true
      Api.GetAllBillBoard(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          const list = response.data.res_content.data_list
          this.sum_data = response.data.res_content.sum_data
          this.fieldConf = response.data.res_content.field_conf
          if (list[0].week > 0) {
            var forlen = list[0].week - 1
          } else {
            var forlen = 6
          }
          var simple = {
            date: '',
            billboard_detil: []
          }
          for (let i = 0; i < forlen; i++) {
            list.unshift(simple)
          }

          this.isDisable = false
          list && list.forEach(item => {
            // 是否可以点击今天
            if (parseTime(new Date(), '{y}-{m}-{d}') == item.date) {
              this.isDisable = true
            }
            // 按照自定义字段顺序拼接展示
            item.billboard_detil && item.billboard_detil.forEach(a => {
              a.splice_plate = ''
              this.fieldConf.field_list.forEach(j => {
                if (a[j.field_code]) {
                  if (j.field_type === 'number') {
                    a.splice_plate += this.noShowInfo || !a.can_watch_cost ? '*** | ' : number_format(a[j.field_code]) + '\xa0' + '|' + '\xa0'
                  } else {
                    a.splice_plate += a[j.field_code] + '\xa0' + '|' + '\xa0'
                  }
                }
              })
              // 删除末尾字符串'|'
              if (a.splice_plate.length > 0) {
                a.splice_plate = a.splice_plate.substr(0, a.splice_plate.length - 2)
              }
            })
          })
          this.$set(this, 'list', list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 导出
    handleExport() {
      this.exportLoading = true
      this.listQuery.status = this.statusListQuery.length > 0 ? this.statusListQuery.join(',') : ''
      Api.ExportBrand(this.listQuery).then(res => {
        this.exportLoading = false
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(() => {
        this.exportLoading = false
      })
    },
    changeTime(val) {
      if (val == 'dateWeek') {
        this.queryWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay() + 1))
        this.queryMonth = undefined
      } else {
        this.queryWeek = undefined
        this.queryMonth = new Date(new Date().setDate(1))
      }
      this.getList()
    },
    handleDetail(item) {
      const listQuery = Object.assign({}, this.listQuery)
      if (!item.date) return
      this.dialogDetailVisible = true
      listQuery.start_time = item.date
      listQuery.end_time = item.date
      this.detailListLoading = true
      Api.GetBillBoardResponses(listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          const list = response.data.res_content.data_list
          this.detailList = list && list[0].billboard_detil
          this.detailfieldConf = response.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.detailListLoading = false
      })
    },
    // 用户自定义展示字段
    openUserOptions() {
      this.$refs.headerMenu.handleTableHeaderMenu()
    },
    // 推广详情
    handleOpenDetail(obj) {
      this.dialogDetailVisible = false
      let toPath = ''
      if (obj.work_type !== 1) {
        toPath = 'promotionDetail'
      } else {
        toPath = 'livePromotionDetail'
      }
      this.$router.push({
        path: toPath,
        query: {
          work_no: obj.work_no,
          backUrl: 'promoteImplementation',
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    }
  }
}
</script>
<style  lang="scss" scoped>
.fz-28{
  font-size: 28px;
}
.filter-container{
  div{
    margin-right: 5px;
  }
}
.surnitem_head {
  border-top: 1px solid #eee;
  border-right: 1px solid #eee;
  border-bottom: 1px solid #eee;
  width: 14.28%;
  padding: 10px 0;
}
.surnitem_head:nth-child(7n-6){
  border-left: 1px solid #eee;
}
.surnitem {
  border-right: 1px solid #eee;
  border-bottom: 1px solid #eee;
  width: 14.28%;
  height: 140px;
  overflow: hidden;
}
.surnitem:nth-child(7n-6){
  border-left: 1px solid #eee;
}
.surnitem_week{
  height: 70vh;
}
.billboard_detail_content {
  font-size: 12px;
  padding: 0 10px;
  cursor: pointer;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  margin: 0 0 3px 0;
}
.billboard_active{
  background-color: #d9eafe;
}
</style>

