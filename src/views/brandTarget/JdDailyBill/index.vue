<template>
  <!-- 京东平台日账单 -->
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-date-picker
            v-trim
            v-model="listQuery.time"
            type="daterange"
            align="right"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            style="width:250px;vertical-align: middle;margin-bottom: 10px;"/>
          <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="数据状态" style="width:150px;" class="filter-item">
            <el-option v-for="item in statusList" :key="item.value + item.name" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="店铺名称" style="width:150px;" class="filter-item" @change="handleShopChange($event,true)">
            <el-option v-for="item in shopList" :key="item.value + item.name" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.nick_name" clearable filterable placeholder="客户网名" style="width:150px;" class="filter-item" >
            <el-option v-for="item in nickNameList" :key="item.value + item.name" :label="item.name" :value="item.name"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            type="primary"
            round
            icon="el-icon-upload2"
            @click="handleUpload({},1)">上传</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">

        </div>
      </AdvancedSearch>
      <el-table
        v-loading="listLoading"
        ref="table"
        :height="tableHeight"
        :key="0"
        :data="list"
        class="tableStyle2"
        border
        fit
        stripe
        highlight-current-row
        style="width:100%;margin-top:10px;"
        header-cell-class-name="headerstyle2"
        @row-contextmenu="openMenu"
        @header-contextmenu="openHeaderMenu"
        @header-dragend="handleDragent">
        <template v-for="(item,index) in field_conf.field_list">
          <el-table-column
            v-if="item.field_code=='status'"
            :label="item.field_name"
            :key="index"
            :prop="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width?item.field_width:''"
            sortable>
            <template slot-scope="scope">
              <span :class="scope.row.status==0?'statusColor':''">{{ scope.row.status==0?'待生成':'已生成' }}</span>
            </template>
          </el-table-column>
          <el-table-column
            v-else-if="item.field_code=='remark'"
            :label="item.field_name"
            :key="index"
            :show-overflow-tooltip="true"
            :prop="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width?item.field_width:''"
            sortable/>
          <el-table-column
            v-else-if="item.field_code=='total_sales_num'"
            :label="item.field_name"
            :key="index"
            :prop="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width?item.field_width:''"
            sortable>
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.total_sales_num,0) }}</span>
            </template>
          </el-table-column>
          <el-table-column
            v-else-if="item.field_code=='total_amount'"
            :label="item.field_name"
            :key="index"
            :prop="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width?item.field_width:''"
            sortable>
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.total_amount,2) }}</span>
            </template>
          </el-table-column>
          <el-table-column
            v-else-if="item.field_code=='total_amount_rmb'"
            :label="item.field_name"
            :key="index"
            :prop="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width?item.field_width:''"
            sortable>
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.total_amount_rmb,2) }}</span>
            </template>
          </el-table-column>
          <el-table-column v-else :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
            <template slot-scope="scope">
              <span>{{ scope.row[item.field_code] }}</span>
            </template>
          </el-table-column>
        </template>
      </el-table>
      <pagination
        v-show="total>0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList" />
      <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-folder" @click.native="handleDetail(activeTableRow.id)">
            <span>详情</span>
          </el-dropdown-item>
          <div v-if="activeTableRow.status == 0">
            <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="handleGenerate(activeTableRow)">
              <span>生成数据报表</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-refresh-right" @click.native="handleUpload(activeTableRow,2)">
              <span>重新上传</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
              <span>删除</span>
            </el-dropdown-item>
          </div>
        </div>
      </Contextmenu>
      <UploadBills ref="uploadBill" :flag="flag" :upload-info="uploadInfo" :id="rowId" :import-type="importType" @handleDetail="handleDetail" @handleFilter="handleFilter" />
    </div>
</div></template>
<script>
import Api from '@/api/brandTarget/jdDailyBill'
import UploadBills from '../components/UploadBills'
import '@/styles/brandTarget/index.scss'
import { GetBaseData, GetBaseDataByCondition } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
import { parseTime, number_format } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'JdDailyBill',
  components: { Pagination, Contextmenu, HeaderContextmenu, UploadBills, AdvancedSearch },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {

  },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        time: [parseTime(new Date(new Date().getTime() - 3600 * 1000 * 24 * 30), '{y}-{m}-{d}'), parseTime(new Date(), '{y}-{m}-{d}')]
      },
      activeTableRow: {},
      listLoading: false,
      list: [],
      field_conf: {},
      statusList: [],
      shopList: [],
      nickNameList: [],
      currencyList: [],
      flag: 1, // 1是新建 2是重新上传
      uploadInfo: {},
      rowId: 0,
      importType: ''
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    number_format,
    getInfo() {
      GetBaseData({ codetypes: 'currency,jingdong_shop,jingdong_bill_status' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.statusList = response.data.res_content.jingdong_bill_status
          this.currencyList = response.data.res_content.currency
          this.shopList = response.data.res_content.jingdong_shop
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getNickNameList(shop_no) {
      GetBaseDataByCondition({ code_type: 'jingdong_nick_name', memo: shop_no }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.nickNameList = res.data.res_content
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
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.time && this.listQuery.time.length > 0) {
        listQuery.bill_date_from = this.listQuery.time[0]
        listQuery.bill_date_to = this.listQuery.time[1]
      } else {
        listQuery.bill_date_from = ''
        listQuery.bill_date_to = ''
      }
      delete listQuery.time
      Api.GetJingDongDailyBillList(listQuery).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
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

    handleShopChange(shop_no) {
      this.$set(this.listQuery, 'nick_name', '')
      if (shop_no) {
        this.getNickNameList(shop_no)
      } else {
        this.$set(this, 'nickNameList', [])
      }
    },

    // 详情
    handleDetail(Id) {
      this.$router.push({
        name: 'jdDailyBillDetail',
        query: {
          id: Id,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },

    // 生成数据报表
    handleGenerate(row) {
      const h = this.$createElement
      this.$msgbox({
        title: ' ',
        message: h('div', null, [
          h('p', null, `数据一旦生成后，`),
          h('p', null, `已上传的数据将不再重新处理！`)
        ]),
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        center: true,
        dangerouslyUseHTMLString: true,
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.GenerateJingDongDailyBill({
              id: row.id
            }).then(res => {
              done()
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '生成数据成功'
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

    // 重新上传
    handleUpload(row, flag) {
      this.flag = flag
      this.importType = 'list'
      if (+flag === 2) {
        const propertiesToUpdate = ['bill_date', 'nick_name', 'shop_no', 'currency_code', 'remark']
        propertiesToUpdate.forEach(prop => {
          this.$set(this.uploadInfo, prop, row[prop])
        })
        this.rowId = row.id
      }

      this.$nextTick(() => {
        this.$refs.uploadBill.handleOpen()
      })
    },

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
            Api.DeleteJingDongDailyBill({
              id: row.id
            }).then(res => {
              done()
              if (+res.data.res_status_code === 0) {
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
    }

  }
}
</script>
