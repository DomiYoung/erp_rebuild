<template>
  <!-- 品牌目标审批 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim :clearable="false" v-model="listQuery.target_year" class="filter-item" type="year" value-format="yyyy" placeholder="请选择年"/>
      <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="审批状态" style="width:150px;" class="filter-item">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.create_user_id" clearable filterable placeholder="申请人" style="width:150px;" class="filter-item">
        <el-option v-for="item in creareUserList" :key="item.create_user_id" :label="item.create_user" :value="item.create_user_id"/>
      </el-select>
      <el-input v-trim v-model="listQuery.title" clearable filterable placeholder="请输入标题" style="width:200px;" class="filter-item"/>
      <el-select v-trim v-model="listQuery.approval_type" clearable filterable placeholder="请选择审批类型" style="width:150px;" class="filter-item">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddApproval">创建审批</el-button>
      <!-- 目标版本 -->
      <!-- <SwitchBase class="filter-item" :value="listQuery.target_version" @switch="switchHandle"/> -->
      <span class="filter-item predictFont">{{ listQuery.target_version > 0  ? '业务预测' : '财务预算' }}</span>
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
        <el-table-column v-if="item.field_code=='original_target_amount'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.original_target_amount,0) }}</span>
          </template>
        </el-table-column>
        <!-- 待审批目标 -->
        <el-table-column v-else-if="item.field_code=='target_amount'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.target_amount,0) }}</span>
          </template>
        </el-table-column>
        <!-- 当前目标 -->
        <el-table-column v-else-if="item.field_code=='current_target_amount'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.current_target_amount,0) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='change_rate'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <div>
              <div
                v-if="(scope.row.current_target_amount&&scope.row.target_amount.toFixed(0)-scope.row.current_target_amount.toFixed(0))!=0"
                :class="[scope.row.target_amount.toFixed(0)-scope.row.current_target_amount.toFixed(0)>0?'red':'simpleGreen']">
                <span>{{ scope.row.target_amount.toFixed(0)-scope.row.current_target_amount.toFixed(0)>0?" ↑ ":" ↓ " }}{{ number_format(rideClac(Math.abs(scope.row.change_rate),100),0) }}%</span>
              </div>
              <span v-else>= {{ number_format(rideClac(scope.row.change_rate,100),0) }}%</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='status'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <tag :scene="changeType(scope.row)[1]">{{ changeType(scope.row)[0] }}</tag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='create_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='approve_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.approve_time) }}</span>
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
        <el-dropdown-item v-if="activeTableRow.status==0 ||activeTableRow.status==3" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>去编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==0 ||activeTableRow.status==3" size="mini" icon="el-icon-s-check" @click.native="handleAudit(activeTableRow)">
          <span>提交审批</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==1" size="mini" icon="el-icon-refresh-left" @click.native="handleCancelAudit(activeTableRow)">
          <span>撤回</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status!==2" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-folder" @click.native="handleDetail(activeTableRow)">
          <span>详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :in-dialog="true" :id="activeTableRow.id" show-type="text" type="bcst_yearly_draft_plan_tbl" detail-type="bcst_yearly_draft_plan_detail_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import { parseTime, number_format, rideClac } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import Api from '@/api/brandTarget/brandTargetApproval'
import ApiCommon from '@/api/brandTarget/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import SwitchBase from '../components/SwitchBase'
export default {
  name: 'BrandTargetApproval',
  components: { Pagination, Contextmenu, HeaderContextmenu, Log, SwitchBase },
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
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        target_year: parseTime(new Date(), '{y}'),
        target_version: 1
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      creareUserList: [],
      statusList: [],
      typeList: [
        { value: '1', name: '品牌' },
        { value: '2', name: '红人' }
      ]
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    number_format,
    rideClac,
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'channel_sales_target' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      Api.GetTargetBrandApprovalUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.creareUserList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 判断是否财务BP
      Api.GetIsFinancialBP().then((response) => {
        // 1 财务 target_version对应的是0
        // 0 非财务 target_version对应的是1
        if (response.data.res_status_code === '0') {
          const bol = response.data.res_content
          this.$set(this.listQuery, 'target_version', bol < 1 ?  1 : 0)
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      Api.GetBrandChannelSalesTargetCrList(this.listQuery).then(res => {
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
    // 打开审批弹框
    handleAddApproval() {
      const flag = 'create'
      const row = { approval_type: '1' }
      this.handleOpenDetail(flag, row)
    },
    // 编辑
    handleEdit(row) {
      const flag = 'edit'
      this.handleOpenDetail(flag, row)
    },
    // 详情
    handleDetail(row) {
      const flag = 'look'
      this.handleOpenDetail(flag, row)
    },
    handleOpenDetail(flag, row) {
      this.$router.push({
        name: flag == 'create' ? 'createTarget' : 'targetDetail',
        query: {
          flag: flag,
          id: flag == 'create' ? '0' : row.id,
          status: row.status,
          approval_type: row.approval_type,
          target_version: flag == 'create' ? null : this.listQuery.target_version,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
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
    // 删除
    handleDelete(row) {
      const h = this.$createElement
      this.$msgbox({
        title: '提示',
        message: h('p', null, [
          h('span', null, `确认删除吗?`)
        ]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            ApiCommon.DeleteBcstSalesTarget({
              id: row.id
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功'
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
      this.statusList && this.statusList.forEach(element => {
        if (element.value == row.status) {
          returnVal.push(element.name)
          returnVal.push(element.style_label)
        }
      })
      return returnVal
    },
    // 目标版本切换
    switchHandle(val) {
      this.$set(this.listQuery, 'target_version', val)
      this.getList()
    }
  }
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
