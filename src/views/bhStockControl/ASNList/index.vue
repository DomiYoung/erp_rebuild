<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2022-07-20 14:05:21
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.receipt_warehouse_code" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.asn_bh_no" placeholder="请输入收货单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.src_order_no" placeholder="请输入源单单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="time1"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="制单日期"
            end-placeholder="结束日期"
            @keyup.enter.native="handleFilter"
            @change="changeCreateTime"/>
          <el-select v-trim v-model="listQuery.push_status" class="filter-item" clearable style="width: 150px;" placeholder="推送状态" collapse-tags multiple @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_asn_push_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.order_status" class="filter-item" clearable style="width: 150px;" placeholder="订单状态" collapse-tags multiple @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_asn_order_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreater">新建</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="申请入库单号" prop="asn_stockin_no">
                  <el-input v-trim v-model="listQuery.asn_stockin_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="境外发货人" prop="consignor">
                  <el-input v-trim v-model="listQuery.consignor" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="备案编号" prop="sku_no">
                  <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备案产品条码" prop="record_barcode">
                  <el-input v-trim v-model="listQuery.record_barcode" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="货品编号" prop="spec_no">
                  <el-input v-trim v-model="listQuery.spec_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货品名称" prop="spec_name">
                  <el-input v-trim v-model="listQuery.spec_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="业务类型" prop="entry_type">
                  <el-select v-trim v-model="listQuery.entry_type" class="w100" clearable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_asn_business_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="物流渠道" prop="logistics_channel_code">
                  <el-select v-trim v-model="listQuery.logistics_channel_code" class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_asn_logistics_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="销售类型" prop="sales_type">
                  <el-select v-trim v-model="listQuery.sales_type" class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.wms_asn_sell_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="进出口口岸" prop="import_export_port">
                  <el-input v-trim v-model="listQuery.import_export_port" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                  <!-- <el-select v-trim v-model='listQuery.import_export_port' class="w100" clearable filterable placeholder='请选择' @keyup.enter.native="handleFilter" >
                                    <el-option v-for="item in baseInfo.wms_asn_ieport" :key="item.value" :label="item.name" :value="item.value">
                                    </el-option>
                                </el-select> -->
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="memo">
                  <el-input v-trim v-model="listQuery.memo" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期" prop="update_time">
                  <el-date-picker v-trim v-model="update_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeUpdateTime"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="" prop="lack_no_tag">
                  <el-checkbox v-trim v-model="listQuery.lack_no_tag" true-label="1" false-label="0">缺少源单信息的ASN</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- :summaryMethod="summaryMethod" -->
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="asn_stockin_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.asn_stockin_no }}</a>
      </template>
      <template slot="status" slot-scope="slotProps">
        <span v-if="slotProps.row.status == 5">已删除</span>
        <span v-if="slotProps.row.status == 10">草稿</span>
        <span v-if="slotProps.row.status == 20">确认</span>
        <span v-if="slotProps.row.status == 25">待审核</span>
        <span v-if="slotProps.row.status == 30">审核通过</span>
        <span v-if="slotProps.row.status == 40">在途</span>
        <span v-if="slotProps.row.status == 50">收货中</span>
        <span v-if="slotProps.row.status == 60">收货完成</span>
      </template>
      <template slot="push_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="asn_bh_no" slot-scope="slotProps">
        <span>{{ slotProps.row.asn_bh_no || '待生成' }}</span>
      </template>
      <template slot="src_order_no" slot-scope="slotProps">
        <div v-if="slotProps.row.src_order_no">
          <el-popover :width="slotProps.row.src_order_no.length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.src_order_no" :key="index" :span="slotProps.row.src_order_no.length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.src_order_no&&slotProps.row.src_order_no.length>1" slot="reference" :class="[{'colord9': slotProps.row.lack_no_tag>0}, 'primarycolor', 'cp']">({{ slotProps.row.src_order_no.length }}){{ slotProps.row.src_order_no[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.src_order_no&&slotProps.row.src_order_no.length==1" class="primarycolor cp">{{ slotProps.row.src_order_no[0] }}</span>
        </div>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>订单详情</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>

</template>

<script>
import '@/styles/bhStockControl/index.scss'
import { GetAsnList } from '@/api/bhStockControl/ASNList'
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { addClac } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ASNList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      time1: '',
      update_time: '', // 修改时间
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogVisible: false, //
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        lack_no_tag: 0,
        update_user_name: '',
        memo: '',
        create_user_name: '',
        import_export_port: '',
        sales_type: '',
        logistics_channel_code: '',
        entry_type: '',
        spec_name: '',
        spec_no: '',
        record_barcode: '',
        sku_no: '',
        consignor: '',
        asn_stockin_no: '' // 申请入库单号
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      skuTypeList: [],
      skuStateList: [],
      pickerOptions: {
        shortcuts: [
          {
            text: '今天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近3天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 3)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近7天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近15天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 15)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近30天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      },
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      wms_asn_order_typeList: [], // 订单状态
      wms_asn_push_typeList: [], // 推送状态
      import_export_portList: [], // 进出口
      logistics_channel_codeList: [], // 物流渠道
      entry_typeList: [], // 业务类型
      sales_typeList: [], // 销售类型
      receipt_warehouseList: [], // 仓库
      updateUserList: [], // 更新人
      btnPrev: false,
      btnNext: false,
      baseInfo: {}
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {},
  destroyed() {},
  methods: {
    addClac,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 推送状态
      this.listQuery['push_status'] &&
        (listQuery['push_status'] = this.listQuery['push_status'].join(','))
      // 订单状态
      this.listQuery['order_status'] &&
        (listQuery['order_status'] = this.listQuery['order_status'].join(','))
      // 建单时间 建单最晚时间
      if (this.time1 && this.time1.length > 0) {
        listQuery.asn_create_time = this.time1[0]
        listQuery.asn_end_time = this.time1[1]
      } else {
        listQuery.asn_create_time = ''
        listQuery.asn_end_time = ''
      }
      // 修改起止日期 修改起止日期
      if (this.update_time && this.update_time.length > 0) {
        listQuery.modify_start_time = this.update_time[0]
        listQuery.modify_end_time = this.update_time[1]
      } else {
        listQuery.modify_start_time = ''
        listQuery.modify_end_time = ''
      }
      GetAsnList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'wms_outsource_bonded_warehouse,wms_asn_push_type,wms_asn_order_type,wms_asn_business_type,wms_asn_logistics_type,wms_asn_sell_type,wms_asn_sell_type,wms_asn_ieport'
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
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 更改建单时间
     * @param {type}
     * @return {type}
     */
    changeCreateTime() {
      this.$set(
        this.listQuery,
        'asn_create_time',
        (this.time1 && this.time1[0]) || ''
      )
      this.$set(
        this.listQuery,
        'asn_end_time',
        (this.time1 && this.time1[1]) || ''
      )
      // this.handleFilter();
    },
    /**
     * @description: 更改修改时间
     * @param {type}
     * @return {type}
     */
    changeUpdateTime() {
      this.$set(
        this.listQuery,
        'modify_start_time',
        (this.update_time && this.update_time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'modify_end_time',
        (this.update_time && this.update_time[1]) || ''
      )
      // this.handleFilter();
    },
    /**
     * @description: 创建 导入
     * @param {*}
     * @return {*}
     */
    handleCreater() {
      this.$router.push({
        path: 'createASN',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'ASNList'
        }
      })
    },
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    /**
     * @description: 查看详情
     * @param {*} obj
     * @return {*}
     */
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(
        this.list.length,
        this.listQuery.page_no,
        this.listQuery.page_size,
        this.listindex,
        this.total
      );
      [this.btnPrev, this.btnNext] = arr
      this.$router.push({
        path: 'editASN',
        query: {
          id: obj.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看
          backUrl: 'ASNList'
        }
      })
    },
    // summaryMethod(data) {
    //     data.columns.length>0&&this.getSum(data);
    // },
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['status'] = data.map(item => Number(item['status']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计1'
          return
        }
        switch (column.property) {
          case 'status':
            sums[index] = this.sum(values['status'])
            break
          default:
            break
        }
      })

      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
      if (val) {
        this.handleFilter()
      }
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_asn_push_type &&
        this.baseInfo.wms_asn_push_type.forEach(element => {
          if (element.value == row.push_status) {
            returnVal.push(element.name)

            returnVal.push(element.style_label)
          }
        })
      return returnVal
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
