<template>
  <!-- 店铺/组目标列表  -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.year" class="filter-item" type="year" value-format="yyyy" placeholder="请选择年"/>
      <el-select v-trim v-model="listQuery.group_rch_id" clearable placeholder="请选择渠道" collapse-tags style="width:180px;" class="filter-item">
        <el-option v-for="item in realChannelList" :key="item.id" :label="item.group_name" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.group_sfc_id" clearable placeholder="选择组名" style="width:150px;" class="filter-item">
        <el-option v-for="item in groupNameList" :key="item.id" :label="item.group_name" :value="item.id"/>
      </el-select>
      <el-checkbox v-trim v-model="isShowUp" :true-label="1" :false-label="0">显示增涨率</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <!-- 目标版本 -->
      <SwitchBase class="filter-item" @switch="switchHandle"/>
    </div>
    <ViewTable :list-loading="listLoading" :header-list="headerList" :is-show-up="isShowUp" :judge-field="'detail_type'" :list="list" :height="height" @openMenu="openMenu" @handleChangeTarget="handleChangeTarget"/>
    <SettingTarget ref="SettingTarget" :operate="'view'" :query="settingTargetQuery" :show-rate="false" :title="titleName" :target="target" :target-type="targetType" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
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
import SwitchBase from '../components/SwitchBase'
export default {
  name: 'ShopAndGroupTargetSettingList',
  components: { Pagination, Contextmenu, SettingTarget, ViewTable, SwitchBase },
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
        year: parseTime(new Date(), '{y}'),
        target_version: 1
      },
      list: [],
      groupNameList: [],
      realChannelList: [],
      radio: 'channel',
      headerList: [
        { name: '渠道', value: 'real_channel_name' },
        { name: '组名', value: 'group_name' },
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
      Api.GetGroupTargetList(this.listQuery).then(res => {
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
      Api.ExportGroupTargetList(this.listQuery).then(res => {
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
        // data.sales_unit_id = row.sales_unit_id;
        data.group_rch_id = row.group_rch_id
        data.group_sfc_id = row.group_sfc_id
        data.brand_code = row.brand_code
        this.settingTargetQuery = data
        if (data.month) {
          this.titleName = '查看目标 ：' + row.real_channel_name + ' / ' + row.group_name + ' / ' + data.month + '月'
        } else {
          this.titleName = '查看目标 ：' + row.real_channel_name + ' / ' + row.sales_unit_name + ' /合计'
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
    },
    // 跳转
    handleLook(row) {
      this.$router.push({
        name: 'shopAndGroupTargetSettingDetail',
        query: {
          year: row[this.judgeField] == 0 ? row.year : Number(row.year) + 1,
          group_name: row.group_name,
          group_rch_id: row.group_rch_id,
          channel_name: row.real_channel_name,
          group_sfc_id: row.group_sfc_id,
          sales_unit_id: row.sales_unit_id,
          target_version: this.listQuery.target_version,
          t: +new Date()
        }
      })
    },
    // 目标版本切换
    switchHandle(val) {
      this.listQuery.target_version = val
      this.getList()
    }
  }
}
</script>
