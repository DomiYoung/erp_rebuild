<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2023-12-25 19:39:19
-->
<template>
  <!-- 渠道组目标列表 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.year" class="filter-item" type="year" value-format="yyyy" placeholder="请选择年度(默认当年)"/>
      <el-select v-trim v-model="listQuery.status" clearable placeholder="审批状态" style="width:150px;" class="filter-item">
        <el-option v-for="item in baseInfo.channel_sales_target" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <!-- @change="handleChannelChange" -->
      <el-select v-trim v-model="listQuery.group_rch_id" clearable placeholder="请选择渠道" collapse-tags style="width:180px;" class="filter-item">
        <el-option v-for="item in realChannelList" :key="item.id" :label="item.group_name" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.group_sfc_id" clearable placeholder="选择组名" style="width:150px;" class="filter-item">
        <el-option v-for="item in groupNameList" :key="item.id" :label="item.group_name" :value="item.id"/>
      </el-select>
      <el-input v-trim v-model="listQuery.title" clearable placeholder="请输入标题" style="width:200px;" class="filter-item"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleApproval">创建审批</el-button>
      <!-- 目标版本 -->
      <!-- <SwitchBase class="filter-item" @switch="switchHandle"/> -->
      <span class="filter-item predictFont">业务预测</span>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :height="height"
      :key="0"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column
          v-if="item.field_code=='group_name'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span v-if="scope.row.children_count>0" class="blue">({{ scope.row.children_count }})</span><span>{{ scope.row.sales_unit_name }}</span>
            <div v-if="scope.row.group_name">
              <el-popover placement="right" trigger="click" @show="getSaleDetailList(scope.row)">
                <el-table v-loading="saleListLoading" :data="gridData" highlight-current-row fit border class="tableStyle2" stripe header-cell-class-name="headerstyle2">
                  <el-table-column width="60" type="index" align="left" label="序号"/>
                  <el-table-column width="140" property="group_name" align="left" label="组名"/>
                  <el-table-column width="160" align="right" label="当前目标销售额">
                    <template slot-scope="scope">
                      <span>{{ amountFormat( scope.row.new_target_amount ) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
                <span v-show="scope.row.group_name&&scope.row.group_name.split(',').length>1" slot="reference" class="blue cp">({{ scope.row.group_name.split(',').length }}){{ scope.row.group_name.split(',')[0] }}</span>
              </el-popover>
              <span v-show="scope.row.group_name&&scope.row.group_name.split(',').length==1" class="primarycolor cp">{{ scope.row.group_name.split(',')[0] }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- 初定目标 -->
        <el-table-column v-else-if="item.field_code=='original_target_amount'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ amountFormat( scope.row.original_target_amount ) }}</span>
          </template>
        </el-table-column>
        <!-- 当前目标 -->
        <el-table-column v-else-if="item.field_code=='new_target_amount'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ amountFormat( scope.row.new_target_amount ) }}</span>
          </template>
        </el-table-column>
        <!-- 待审批目标 -->
        <el-table-column v-else-if="item.field_code=='target_amount'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ amountFormat( scope.row.target_amount ) }}</span>
          </template>
        </el-table-column>
        <!-- 环比 -->
        <el-table-column v-else-if="item.field_code=='link_relative_ratio'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <div>
              <div v-if="scope.row.new_target_amount!=0 && scope.row.target_amount-scope.row.new_target_amount!=0" :class="[scope.row.target_amount-scope.row.new_target_amount>0?'red':'simpleGreen']">
                <i :class="[scope.row.target_amount-scope.row.new_target_amount>0?'el-icon-top':'el-icon-bottom']"></i>
                <span>{{ (Math.abs(scope.row.link_relative_ratio)) }}%</span>
              </div>
              <div v-else>
                <span> <svg-icon class-name="equal" icon-class="equal" /> </span> <span>{{ (scope.row.link_relative_ratio) }}%</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime( scope.row.create_time ) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='approve_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime( scope.row.approve_time ) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='status'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <tag :scene="changeType(scope.row)[1]">{{ changeType(scope.row)[0] }}</tag>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.status =='0' ||activeTableRow.status=='3'" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>去编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status =='0' ||activeTableRow.status=='3'" size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
          <span>提交审批</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status =='1'" size="mini" icon="el-icon-refresh-left" @click.native="handleCancelAudit(activeTableRow)">
          <span>撤回</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-folder" @click.native="handleDetail(activeTableRow)">
          <span>详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status!==2" size="mini" icon="el-icon-delete" @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作记录" show-type="text" type="bcst_yearly_draft_plan_tbl" detail-type="bcst_yearly_draft_plan_detail_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import '@/styles/brandTarget/index.scss'
import Api from '@/api/brandTarget/channelAndShopTargetList.js'
import ApiCommon from '@/api/brandTarget/common.js'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import SwitchBase from '../components/SwitchBase'
export default {
  name: 'ChannelAndShopTargetList',
  components: {
    Pagination, Contextmenu, HeaderContextmenu, Log, SwitchBase
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        group_channel_id: [],
        year: parseTime(new Date(), '{y}'),
        target_version: 1
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      activeTableRow: {},
      baseInfo: {},
      groupNameList: [],
      realChannelList: [],
      gridData: [],
      saleListLoading: false //
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    rideClac,
    amountFormat,
    parseTime,
    getInfo() {
      // 获取渠道
      ApiCommon.GetRealChannelList().then(res => {
        if (res.data.res_status_code == 0) {
          this.realChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes:
                'channel_sales_target'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      ApiCommon.GetSalesForceGroupList({
        // group_rch_id:  ''
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.groupNameList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Api.GetGroupTargetApprovalList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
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
    handleApproval() {
      this.$router.push({
        name: 'channelAndShopTargetSetting',
        query: {
          flag: 'create',
          id: 0,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.channel_sales_target &&
                this.baseInfo.channel_sales_target.forEach(element => {
                  if (element.value == row.status) {
                    returnVal.push(element.name)
                    returnVal.push(element.style_label)
                  }
                })
      return returnVal
    },
    /**
         * @description: 点击获取组销售额详情
         * @param {*}
         * @return {*}
         */
    getSaleDetailList(data) {
      this.gridData = []
      this.saleListLoading = true
      Api.GetGroupNowTargetSaleList({
        id: data.id,
        year: data.year,
        group_rch_id: data.group_rch_id,
        group_sfc_ids: data.group_sfc_ids,
        target_version: this.listQuery.target_version
      }).then(res => {
        this.saleListLoading = false
        if (res.data.res_status_code == 0) {
          this.gridData = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
         * @description: 选择渠道
         * @param {*}
         * @return {*}
         */
    handleChannelChange() {
      // if(!this.listQuery.group_rch_id) {
      //     // 切换渠道 没有渠道时 清空
      //     this.group_sfc_id = '';
      //     this.groupNameList = [];
      //     return;
      // }
      // ApiCommon.GetSalesForceGroupList({
      //     group_rch_id: this.listQuery.group_rch_id
      // }).then( res => {
      //     if ( res.data.res_status_code == 0 ) {
      //         this.groupNameList = res.data.res_content;
      //     } else {
      //         this.$message({
      //             type: "error",
      //             message: res.data.res_message
      //         });
      //     }
      // }).catch( err => {
      //     console.log(err)
      // })
    },
    /**
         * @description: 删除
         * @param {*}
         * @return {*}
         */
    handleDel(activeTableRow) {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [
          h('span', null, '是否删除? ')
        ]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            ApiCommon.DeleteBcstSalesTarget({
              id: activeTableRow.id
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            }).catch(err => {
              instance.confirmButtonLoading = false
              console.log(err)
            })
          } else {
            done()
          }
        }
      }).catch(action => {
      })
    },
    // 提交审批
    handleAudit(row) {
      ApiCommon.CreateBCSTWorkFlow({ id: row.id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '提交成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 撤回
    handleCancelAudit(row) {
      const h = this.$createElement
      this.$msgbox({
        title: '提示',
        message: h('p', null, [
          h('span', null, `确认撤回吗?`)
        ]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            ApiCommon.BCSTStatusChangeRequest({
              id: row.id,
              status: 5
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '撤回成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            }).catch(err => {
              console.log(err)
            })
          } else {
            done()
          }
        }
      }).catch(action => {
      })
    },
    /**
         * @description: 编辑
         * @param {*} row
         * @return {*}
         */
    handleEdit(row) {
      const flag = 'edit'
      this.handleOpenDetail(flag, row)
    },
    /**
         * @description: 详情
         * @param {*} row
         * @return {*}
         */
    handleDetail(row) {
      const flag = 'look'
      this.handleOpenDetail(flag, row)
    },
    handleOpenDetail(flag, row) {
      this.$router.push({
        name: 'channelAndShopTargetSetting',
        query: {
          flag: flag,
          id: flag == 'create' ? '0' : row.id,
          year: row.year,
          target_status: flag == 'create' ? '编辑中' : row.status,
          target_version: flag == 'create' ? null : this.listQuery.target_version,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    /**
         * @description: 状态操作
         * @param {*} id
         * @param {*} status
         * @param {*} msg
         * @return {*}
         */
    statusChange(id, status, msg) {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [
          h('span', null, `确认${msg}?`)
        ]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.UpdateGroupTargetStatus({
              id: activeTableRow.id,
              status: status
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: msg + '成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            }).catch(err => {
              console.log(err)
            })
          } else {
            done()
          }
        }
      }).catch(action => {
        instance.confirmButtonLoading = false
      })
    },
    // 目标版本切换
    switchHandle(val) {
      this.listQuery.target_version = val
      this.getList()
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang="scss" scoped>
  .predictFont {
    font-weight: bold;
    font-size: 14px;
    color: rgb(6, 151, 55);
    margin-left: 10px;
  }
</style>
