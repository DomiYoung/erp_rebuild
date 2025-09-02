<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.user" placeholder="账户ID" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.order_no" placeholder="订单编号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.author_name" placeholder="作者名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.video_id" placeholder="视频ID" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.status" class="filter-item" clearable filterable style="width: 100px;" placeholder="状态" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.celeb_dou_heat_status" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select v-trim v-model="listQuery.reason" class="filter-item wth_150" clearable filterable placeholder="认领异常原因" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.celeb_dou_heat_reason" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-date-picker
        v-trim
        v-model="listQuery.order_time_start"
        type="date"
        clearable
        style="width: 150px;"
        class="filter-item"
        unlink-panels
        range-separator="-"
        format="yyyy-MM-dd "
        value-format="yyyy-MM-dd"
        placeholder="下单时间起"
        @keyup.enter.native="handleFilter" />
      <el-date-picker
        v-trim
        v-model="listQuery.order_time_end"
        type="date"
        clearable
        style="width: 150px;"
        class="filter-item"
        unlink-panels
        range-separator="-"
        format="yyyy-MM-dd "
        value-format="yyyy-MM-dd"
        placeholder="下单时间止"
        @keyup.enter.native="handleFilter" />
      <el-button v-waves :loading="listLoading" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
      <el-button v-waves :loading="exportLoading" class="filter-item hasIcon-btn" type="default" round icon="el-icon-download" @click="handleExport">导出</el-button>
      <el-button v-waves :disabled="multipleSelection.length<1" class="filter-item" type="primary" @click="addShopAndGoodsToHeatNeeds">认领费用明细</el-button>
    </div>
    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :list-query="listQuery"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :select-init="selectInit"
      :selection="true"
      :height="tableHeight + 'px'"
      @getSelectionData="getSelectionData"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog()">
          <Log
            :is-custom="true"
            :is-low-code-tablelist="true"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 认领费用明细 -->
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="'认领费用明细'" width="500px">
      <el-form ref="ruleForm" :rules="rules" :model="formdata" label-position="right" label-width="100px" >
        <el-col :span="24">
          <el-form-item label="店铺名称" prop="claim_nc_shop_no">
            <el-select v-trim v-model="formdata.claim_nc_shop_no" clearable filterable placeholder="请选择店铺" class="w100 filter-item">
              <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="推广商品" prop="claim_goods_no">
            <el-select v-trim v-model="formdata.claim_goods_no" :remote-method="remoteMethod" clearable remote filterable placeholder="请输入推广商品" class="w100 filter-item">
              <el-option v-for="item in goods_list" :key="item.goods_no" :label="item.goods_name" :value="item.goods_no"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="submitBtnLoading" type="primary" @click="handleSubmit">确定</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import {
  GetCelebPromoteDouHeatPageList,
  ExportCelebPromoteDouHeatList,
  AddShopAndGoodsToHeatNeeds
} from '@/api/popularizationHeating'
import { GetBaseData, GetProductInfoByCondition } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { exportBlob } from '@/utils/index'
import {
  GetDistinctNCShopName
} from '@/api/NcShopScopeConfig/NcShopScopeConfigTableList'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
export default {
  name: 'CelebPromoteDouHeat',
  components: {
    CommonTable,
    Contextmenu,
    Log
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listLoading: false,
      exportLoading: false,
      tableHeight: 0, // 初始高度
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      fieldConf: {},
      baseInfo: {},
      multipleSelection: [],
      shopList: [],
      goods_list: [],
      dialogVisible: false,
      submitBtnLoading: false,
      formdata: {},
      activeTableRow: {},
      logData: {},
      rules: {
        claim_nc_shop_no: [
          { required: true, message: '请选择店铺', trigger: 'change' }
        ],
        claim_goods_no: [
          { required: true, message: '请输入推广商品', trigger: 'change' }
        ]
      }
    }
  },
  computed: {},
  watch: {},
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

  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    exportBlob,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonTable.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_dou_heat_status,celeb_dou_heat_reason,'
      }).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.baseInfo = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetDistinctNCShopName().then(res => {
        this.shopList = res.data.res_content
      })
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
      GetCelebPromoteDouHeatPageList({
        ...listQuery,
        ...tableListQuery
      }).then((response) => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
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
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      ExportCelebPromoteDouHeatList({
        ...this.listQuery
      }).then((response) => {
        this.exportLoading = false
        this.exportBlob(response)
      })
    },
    selectInit(row) {
      return row.reason_code === 1
    },
    getSelectionData(data) {
      this.multipleSelection = data
    },
    addShopAndGoodsToHeatNeeds() {
      const shopsList = this.multipleSelection.filter(item => item.claim_nc_shop_no)
      const goodsList = this.multipleSelection.filter(item => item.claim_goods_no)
      if (shopsList.length > 0 || goodsList.length > 0) {
        this.$set(this.formdata, 'claim_nc_shop_no', shopsList[0].claim_nc_shop_no)
        this.$set(this.formdata, 'claim_goods_no', shopsList[0].claim_goods_no)
        this.remoteMethod(shopsList[0].claim_goods_no)
      } else {
        this.$set(this.formdata, 'claim_nc_shop_no', '')
        this.$set(this.formdata, 'claim_goods_no', '')
      }
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate()
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        GetProductInfoByCondition({ goods_name: query }).then(response => {
          if (response.data.res_status_code == 0) {
            this.goods_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.goods_list = []
      }
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const head_needs_ids = this.multipleSelection.map(item => item.heat_needs_id).join(',')
          this.submitBtnLoading = true
          AddShopAndGoodsToHeatNeeds({
            head_needs_ids,
            ...this.formdata
          }).then(response => {
            this.submitBtnLoading = false
            if (response.data.res_status_code === '0') {
              this.dialogVisible = false
              this.handleFilter()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.commonTable.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleOpenLog() {
      this.logData = {
        listQuery: {
          key: this.activeTableRow.heat_needs_id,
          table: 'celeb_promote_heat_detail_tbl',
          serviceCode: 'celeb'
        }
      }
    }
  }
}
</script>

