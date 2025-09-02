<template>
  <!-- 渠道目标详情页 -->
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.year" class="filter-item" style="width:200px" disabled placeholder="请选择年"/>
      <el-input v-trim v-model="listQuery.name" class="filter-item" style="width:200px" disabled/>
      <el-select v-trim v-if="source=='channel'" v-model="listQuery.brand_list" class="filter-item" style="width:400px" multiple clearable filterable placeholder="品牌">
        <el-option v-for="item in brandList" :key="item.code + item.name" :label="item.name" :value="item.code"/>
      </el-select>
      <el-select v-trim v-if="source=='brand'" v-model="listQuery.group_rch_list" class="filter-item" style="width:400px" multiple clearable filterable placeholder="渠道">
        <el-option v-for="item in channelList" :key="item.code + item.name" :label="item.name" :value="item.code"/>
      </el-select>
      <el-select v-trim v-if="source=='celeb'" v-model="listQuery.celebrity_list" class="filter-item" style="width:400px" multiple clearable filterable placeholder="全部红人">
        <el-option v-for="item in celebList" :key="item.code + item.name" :label="item.name" :value="item.code"/>
      </el-select>
      <el-checkbox v-trim v-model="isShowUp" :true-label="1" :false-label="0">显示增涨率</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>

      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <ViewTable :list-loading="listLoading" :header-list="headerList[source]" :is-show-up="isShowUp" :judge-field="judgeField" :list="list" :height="height" @openMenu="openMenu" @handleChangeTarget="handleChangeTarget"/>

    <SettingTarget ref="SettingTarget" :operate="'view'" :query="settingTargetQuery" :show-rate="false" :title="titleName" :target="target" />

  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, number_format } from '@/utils/index'
import CommonApi from '@/api/brandTarget/common'
import Api from '@/api/brandTarget/channelTargetList'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import SettingTarget from '../components/SettingTarget'
import ViewTable from '../components/ViewTable'
export default {
  name: 'ChannelTargetDetail',
  components: { Pagination, Contextmenu, SettingTarget, ViewTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        year: this.$route.query.year,
        name: this.$route.query.name,
        target_version: Number(this.$route.query.target_version) || null
      },
      list: [],
      channelList: [],
      brandList: [],
      celebList: [],
      source: this.$route.query.type,
      months: [
        { name: '1月', value: 'month_1_amount' },
        { name: '2月', value: 'month_2_amount' },
        { name: '3月', value: 'month_3_amount' },
        { name: '4月', value: 'month_4_amount' },
        { name: '5月', value: 'month_5_amount' },
        { name: '6月', value: 'month_6_amount' },
        { name: '7月', value: 'month_7_amount' },
        { name: '8月', value: 'month_8_amount' },
        { name: '9月', value: 'month_9_amount' },
        { name: '10月', value: 'month_10_amount' },
        { name: '11月', value: 'month_11_amount' },
        { name: '12月', value: 'month_12_amount' },
        { name: '合计', value: 'total_amount' }
      ],
      queryList: {
        page_size: 200,
        page_no: 1
      },
      settingTargetQuery: {},
      titleName: '',
      target: 0,
      sourceList: {
        brand: {
          api: 'GetBcstBrandChannelSalesTargetPlanDetailList',
          downloadApi: 'ExportBcstBrandChannelPlanSalesTarget'
        },
        celeb: {
          api: 'GetBcstCelebritySalesTargetPlanDetailList',
          downloadApi: 'ExportBcstCelebrityPlanSalesTarget'
        },
        channel: {
          api: 'GetBcstBrandChannelSalesTargetPlanDetailList',
          downloadApi: 'ExportBcstBrandChannelPlanSalesTarget'
        }
      },
      headerList: {
        brand: [
          { name: '渠道', value: 'group_name' },
          { name: '销售额', value: 'title' }
        ],
        channel: [
          { name: '品牌', value: 'brand_name' },
          { name: '销售额', value: 'title' }
        ],
        celeb: [
          { name: 'KOL', value: 'celebrity_name' },
          { name: '销售额', value: 'title' }
        ]
      },
      isShowUp: 0,
      judgeField: 'target_type'
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    number_format,
    getInfo() {
      CommonApi.GetBcstRealChannelPageList({ ...this.queryList }).then(res => {
        if (res.data.res_status_code == 0) {
          this.channelList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      CommonApi.GetBcstBrandPageList({ ...this.queryList }).then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      CommonApi.GetBcstCelebrityPageList({ ...this.queryList }).then(res => {
        if (res.data.res_status_code == 0) {
          this.celebList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      if (this.source == 'channel') {
        this.$set(this.listQuery, 'Groupby', [2, 1])
        this.$set(this.listQuery, 'group_rch_id', this.$route.query.code)
      }
      if (this.source == 'brand') {
        this.$set(this.listQuery, 'Groupby', [1, 2])
        this.$set(this.listQuery, 'brand_code', this.$route.query.code)
      }
      if (this.source == 'celeb') {
        this.$set(this.listQuery, 'Groupby', [2, 3])
        this.$set(this.listQuery, 'group_rch_id', this.$route.query.code)
      }
      console.log('拿到的数据', this.listQuery)
      Api[this.sourceList[this.source].api](this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导出
    handleDownload() {
      if (this.source == 'channel') {
        this.$set(this.listQuery, 'Groupby', [2, 1])
        this.$set(this.listQuery, 'group_rch_id', this.$route.query.code)
      }
      if (this.source == 'brand') {
        this.$set(this.listQuery, 'Groupby', [1, 2])
        this.$set(this.listQuery, 'brand_code', this.$route.query.code)
      }
      if (this.source == 'celeb') {
        this.$set(this.listQuery, 'Groupby', [2, 3])
        this.$set(this.listQuery, 'group_rch_id', this.$route.query.code)
      }
      Api[this.sourceList[this.source].downloadApi](this.listQuery).then(
        res => {
          if (res.data.res_status_code == 0) {
            window.open(res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },

    handleChangeTarget({ row, column, cell, event }) {
      console.log(this.source)
      if (row.target_type == 0) {
        this.activeTableRow = row
        const data = {}
        data.year = row.year
        data.month = column.property.split('_')[1]
        data.group_rch_id = row.group_rch_id
        data.brand_code = row.brand_code
        this.settingTargetQuery = data
        if (this.source == 'channel') {
          this.titleName = '查看目标 ：' + row.group_name + ' / ' + row.brand_name + ' / ' + data.month + '月'
        }
        if (this.source == 'brand') {
          this.titleName = '查看目标 ：' + row.brand_name + ' / ' + row.group_name + ' / ' + data.month + '月'
        }
        if (this.source == 'celeb') {
          this.titleName = '查看目标 ：' + row.group_name + ' / ' + row.celebrity_name + ' / ' + data.month + '月'
        }
        /* this.titleName =
            this.source == "channel"
              ? "查看目标 ：" + row.group_name + "/" + row.brand_name + "/" + data.month + "月"
              : "查看目标 ：" + row.brand_name + "/" + row.group_name + "/" + data.month + "月"; */
        this.target = row[column.property]
        this.$nextTick(() => {
          this.$refs.SettingTarget.open()
        })
      }
    },

    openMenu(row, column, event) {
      // this.$refs.menu.openMenu(row, column, event);
      // this.activeTableRow = row;
    },
    // 合并列
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (
        column.property == 'index' ||
        column.property == 'celebrity_id' ||
        column.property == 'brand_code' ||
        column.property == 'group_rch_id'
      ) {
        if (rowIndex % 2 === 0) {
          return {
            rowspan: 2,
            colspan: 1
          }
        } else {
          return {
            rowspan: 0,
            colspan: 0
          }
        }
      }
    }
  }
}
</script>
