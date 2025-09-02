<template>
  <!-- 渠道目标列表  -->
  <div class="app-container">
    <div class="filter-container">
      <el-radio-group v-trim v-model="radio" class="filter-item" size="mini" @change="getList">
        <el-radio-button name="渠道目标列表" label="channel">渠道目标列表</el-radio-button>
        <el-radio-button name="品牌目标列表" label="brand">品牌目标列表</el-radio-button>
      </el-radio-group>
      <el-date-picker v-trim v-model="listQuery.year" class="filter-item" type="year" value-format="yyyy" placeholder="请选择年"/>
      <el-select v-trim v-if="radio=='channel'" v-model="listQuery.brand_list" class="filter-item" style="width:400px" multiple clearable filterable placeholder="品牌">
        <el-option v-for="item in brandList" :key="item.code" :label="item.name" :value="item.code"/>
      </el-select>
      <el-select v-trim v-if="radio=='brand'" v-model="listQuery.group_rch_list" class="filter-item" style="width:400px" multiple clearable filterable placeholder="渠道">
        <el-option v-for="item in channelList" :key="item.code" :label="item.name" :value="item.code"/>
      </el-select>
      <el-checkbox v-trim v-model="isShowUp" :true-label="1" :false-label="0">显示增涨率</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <SwitchBase class="filter-item" @switch="switchHandle"/>
    </div>
    <ViewTable :list-loading="listLoading" :header-list="headerList[radio]" :is-show-up="isShowUp" :judge-field="judgeField" :list="list" :height="height" @openMenu="openMenu" @handleChangeTarget="handleChangeTarget"/>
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
import Api from '@/api/brandTarget/channelTargetList'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import SettingTarget from '../components/SettingTarget'
import ViewTable from '../components/ViewTable'
import SwitchBase from '../components/SwitchBase'
export default {
  name: 'ChannelTargetList',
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
      brandList: [],
      radio: 'channel',
      headerList: {
        channel: [
          { name: '渠道', value: 'group_name' },
          { name: '销售额', value: 'title' }
        ],
        brand: [
          { name: '品牌', value: 'brand_name' },
          { name: '销售额', value: 'title' }
        ]
      },
      queryList: {
        page_size: 100,
        page_no: 1
      },
      settingTargetQuery: {},
      titleName: '',
      target: 0,
      targetType: 'brand',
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
    },
    getList() {
      this.listLoading = true
      if (this.radio == 'channel') {
        this.$set(this.listQuery, 'Groupby', ['2'])
        delete this.listQuery.group_rch_list
      }
      if (this.radio == 'brand') {
        this.$set(this.listQuery, 'Groupby', ['1'])
        delete this.listQuery.brand_list
      }
      Api.GetBcstBrandChannelSalesTargetPlanDetailList(this.listQuery).then(
        res => {
          this.listLoading = false
          if (res.data.res_status_code == 0) {
            this.list = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导出
    handleDownload() {
      if (this.radio == 'channel') {
        this.$set(this.listQuery, 'Groupby', ['2'])
      }
      if (this.radio == 'brand') {
        this.$set(this.listQuery, 'Groupby', ['1'])
      }
      Api.ExportBcstBrandChannelPlanSalesTarget(this.listQuery).then(res => {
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

    // 品牌远程搜索
    remoteBrand(query) {
      this.GetBrandList(query)
    },
    // 打开查看目标
    handleChangeTarget({ row, column, cell, event }) {
      if (row.target_type == 0 && ['title', 'group_name', 'brand_name'].indexOf(column.property) < 0) {
        this.activeTableRow = row
        const data = {}
        data.year = row.year
        data.month = column.property.split('_')[1] !== 'amount' ? column.property.split('_')[1] : ''
        data.group_rch_id = row.group_rch_id ? row.group_rch_id : null
        data.brand_code = row.brand_code
        this.settingTargetQuery = data
        if (data.month) {
          this.titleName =
            this.radio == 'channel'
              ? '查看目标 ：' + row.group_name + '/' + data.month + '月'
              : '查看目标 ：' + row.brand_name + '/' + data.month + '月'
        } else {
          this.titleName =
            this.radio == 'channel'
              ? '查看目标 ：' + row.group_name + '/合计'
              : '查看目标 ：' + row.brand_name + '/合计'
        }
        this.target = row[column.property]
        this.targetType = row.type == 1 ? 'brand' : 'celeb'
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
        name: 'channelTargetDetail',
        query: {
          year: row.target_type == 0 ? row.year : Number(row.year) + 1,
          name: this.radio == 'channel' ? row.group_name : row.brand_name,
          code: this.radio == 'channel' ? row.group_rch_id : row.brand_code,
          target_version: this.listQuery.target_version,
          type:
            this.radio == 'channel'
              ? row.type == 2 ? 'celeb' : 'channel'
              : 'brand',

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
