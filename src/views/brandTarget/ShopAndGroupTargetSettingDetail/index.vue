<template>
  <!-- 店铺/组目标列表  -->
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.year" class="filter-item" style="width:200px" disabled placeholder="请选择年"/>
      <el-input v-trim v-model="channel_name" class="filter-item" style="width:200px" disabled/>
      <el-input v-trim v-model="group_name" class="filter-item" style="width:200px" disabled/>
      <el-checkbox v-trim v-model="isShowUp" :true-label="1" :false-label="0">显示增涨率</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <ViewTable :list-loading="listLoading" :header-list="headerList" :is-show-up="isShowUp" :judge-field="'detail_type'" :list="list" :height="height" @handleChangeTarget="handleChangeTarget"/>
    <SettingTarget ref="SettingTarget" :operate="'view'" :query="settingTargetQuery" :show-rate="false" :title="titleName" :target="target" :target-type="targetType" />
    <Contextmenu ref="menu">
      <div slot="menuList">

      </div>
    </Contextmenu>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, number_format } from '@/utils/index'
import CommonApi from '@/api/brandTarget/common'
import Api from '@/api/brandTarget/shopAndGroupTargetSettingList'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import SettingTarget from '../components/SettingTarget'
import ViewTable from '../components/ViewTable'
export default {
  name: 'ShopAndGroupTargetSettingDetail',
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
        group_rch_id: this.$route.query.group_rch_id,
        group_sfc_id: this.$route.query.group_sfc_id,
        target_version: this.$route.query.target_version
        // sales_unit_id: this.$route.query.sales_unit_id
      },
      channel_name: this.$route.query.channel_name,
      group_name: this.$route.query.group_name,
      list: [],
      groupNameList: [],
      realChannelList: [],
      radio: 'channel',
      headerList: [
        // { name: "渠道", value: "real_channel_name" },
        { name: '店铺/组员', value: 'sales_unit_name' },
        { name: '销售额', value: 'sales_description' }
      ],
      queryList: {
        page_size: 100,
        page_no: 1
      },
      settingTargetQuery: {},
      titleName: '',
      target: 0,
      targetType: 'shopOrmember',
      isShowUp: 0,
      judgeField: 'detail_type'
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
      CommonApi.GetSalesForceGroupList({
        group_rch_id: this.listQuery.group_rch_id
      })
        .then(res => {
          if (res.data.res_status_code == 0) {
            this.groupNameList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
        .catch(err => {
          console.log(err)
        })
      CommonApi.GetRealChannelList().then(res => {
        if (res.data.res_status_code == 0) {
          this.realChannelList = res.data.res_content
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
      Api.GetShopOrCrewDetailList(this.listQuery).then(res => {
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
      Api.ExportShopOrCrewDetailList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 打开查看目标
    handleChangeTarget({ row, column, cell, event }) {
      if (row[this.judgeField] == 0) {
        this.activeTableRow = row
        const data = {}
        data.year = row.year
        data.month = column.property.split('_')[1] !== 'amount' ? column.property.split('_')[1] : ''
        data.sales_unit_id = row.sales_unit_id
        data.group_sfc_id = row.group_sfc_id
        data.group_rch_id = row.group_rch_id
        data.brand_code = row.brand_code
        this.settingTargetQuery = data
        if (data.month) {
          this.titleName = '查看目标 ：' + row.group_name + ' / ' + row.sales_unit_name + ' / ' + data.month + '月'
        } else {
          this.titleName = '查看目标 ：' + row.group_name + ' / ' + row.sales_unit_name + ' /合计'
        }
        this.target = row[column.property]
        this.$nextTick(() => {
          this.$refs.SettingTarget.open()
        })
      }
    },
    openMenu({ row, column, event }) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
