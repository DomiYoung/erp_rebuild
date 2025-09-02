<!-- 带货账号列表 -->
<template>
  <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" :close-on-click-modal="false" title="带货账号列表" width="1000px" >
    <div class="filter-container">

      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.platform" disabled class="filter-item" clearable style="width: 150px;" placeholder="店铺平台" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.CelebrPromotePlatform" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.daihuo_account" placeholder="请输入推广ID" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.daihuo_nickname" placeholder="请输入推广昵称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.status" class="filter-item" clearable style="width: 150px;" filterable placeholder="状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.CelebPromoteDHAccount_Status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :list-query="listQuery"
      table-class-name="tableStyle2"
      header-cell-class-name="headerstyle2"
      height="40vh"
      @refresh="getList">
      <!-- 操作 -->
      <template slot-scope="scope" slot="operate">
        <el-button v-if="scope.row.gl_flag" :style="!scope.row.up_flag?'margin-right:10px':''" type="text" @click.prevent="associationCele( scope.row,0 )">关联红人</el-button>
        <el-button v-if="!scope.row.gl_flag&&(checkPower.is_creator||checkPower.has_leader_power)" type="text" @click.prevent="associationCele( scope.row,1 )">取消关联</el-button>
        <el-popover
          v-if="!scope.row.up_flag"
          placement="top-start"
          width="200"
          trigger="hover"
          content="该带货账号被其他推广号引用，无法修改">
          <el-button slot="reference" type="text" style="margin-right:10px" @click.prevent="handleEdit( scope.row )">修改</el-button>
        </el-popover>
        <el-button v-else type="text" @click.prevent="handleEdit( scope.row )">修改</el-button>
        <el-popover
          v-if="!scope.row.up_flag"
          placement="top-start"
          width="200"
          trigger="hover"
          content="该带货账号被其他推广号引用，无法停用">
          <el-button v-if="scope.row.status == 0" slot="reference" type="text" @click.prevent="handleDisable( scope.row,1 )">停用</el-button>
        </el-popover>
        <el-button v-if="scope.row.status == 0&&scope.row.up_flag" type="text" @click.prevent="handleDisable( scope.row,1 )">停用</el-button>
        <el-button v-if="scope.row.status == 1" type="text" @click.prevent="handleDisable( scope.row,2 )">启用</el-button>
      </template>
    </CommonTable>

    <AddTakeGoodsAccount ref="AddTakeGoodsAccount" :opr-type="1" :accept-obj="acceptObj" :daihuo-info="daihuoInfo" :cur-obj="activeTableRow" title-name="修改带货账号" @saveCeleAccount="saveCeleAccount" />
  </el-dialog>
</template>
<script>
import Api from '@/api/mediaPromotion/addTakeGoodsAccount'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import AddTakeGoodsAccount from '../AddTakeGoodsAccount'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'TakeGoodsAccountList',
  components: {
    AdvancedSearch,
    CommonTable,
    AddTakeGoodsAccount
  },
  directives: { waves },
  props: {
    acceptObj: {
      type: Object,
      default: () => {}
    },
    daihuoInfo: {
      type: Object,
      default: () => {}
    },
    checkPower: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        daihuo_account: '',
        daihuo_nickname: '',
        status: '0'
      }, // 搜索条件
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false,
      baseInfo: {},
      activeTableRow: {}
    }
  },
  watch: {
    daihuoInfo: {
      handler(val) {
        if (val) {
          this.$set(this.listQuery, 'platform', val.platform)
        }
      },
      deep: true,
      immediate: true
    },
    acceptObj: {
      handler(val) {
        if (val) {
          this.$set(this.listQuery, 'celeb_id', val.celeb_id)
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    getInfo() {
      GetBaseData({
        codetypes:
        'CelebrPromotePlatform,CelebPromoteDHAccount_Status'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.dialogTableVisible = true
      this.$nextTick(() => {
        if (this.listQuery.platform && this.listQuery.celeb_id) {
          this.getList()
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Api.GetCeleb_Promote_DH_Account({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs['commonTable'].doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 关联红人/取消关联
    associationCele(row, type) {
      this.activeTableRow = row
      const param = {
        celeb_id: this.acceptObj.celeb_id,
        daihuo_id: row.id
      }
      Api[type === 1 ? 'UnAddCeleb_Promote_HR_DH' : 'AddCeleb_Promote_HR_DH'](param).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.$emit('associationCele', { row, type })
          this.dialogTableVisible = false
          // this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 修改
    handleEdit(row) {
      this.activeTableRow = row
      if (!row.up_flag) {
        return false
      } else {
        this.$refs.AddTakeGoodsAccount.handleOpen()
      }
    },
    saveCeleAccount(data) {
      this.getList()
    },
    // 停用/启用
    handleDisable(row, type) {
      this.activeTableRow = row
      if (!row.up_flag) {
        return false
      }
      const param = {
        work_id: this.acceptObj.work_id,
        id: row.id
      }
      Api[type === 1 ? 'DisableCeleb_Promote_DH_Account' : 'EnableCeleb_Promote_DH_Account' ](param).then((res) => {
        if (+res.data.res_status_code === 0) {
          if (+this.daihuoInfo.daihuo_id === +row.id) {
            this.$message({
              type: 'success',
              message: '操作成功，请重新选择带货账号'
            })
          } else {
            this.$message({
              type: 'success',
              message: '操作成功'
            })
          }
          this.getList()
          this.$emit('associationCele', { row, type })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
