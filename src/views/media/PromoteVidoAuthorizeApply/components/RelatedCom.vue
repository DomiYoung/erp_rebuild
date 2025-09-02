<template>
  <div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="关联推广单" width="60%">
      <div class="filter-container">
        <el-input
          v-trim
          v-model="listQuery.workNo"
          placeholder="推广号"
          clearable
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-select v-trim v-model="listQuery.authorizeType" clearable filterable placeholder="授权状态" class="filter-item wth_150" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baseInfo.celeb_promote_authorize_type" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input
          v-trim
          v-model="listQuery.nickName"
          placeholder="红人昵称"
          clearable
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-select v-model="listQuery.brandCode" clearable filterable placeholder="品牌" class="filter-item wth_150" @keyup.enter.native="handleFilter">
          <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
        </el-select>
        <el-select
          v-model="listQuery.wdtSpecNo"
          :remote-method="remoteMethod"
          clearable
          filterable
          remote
          placeholder="推广商品"
          class="filter-item wth_150"
          wth_150
          @keyup.enter.native="handleFilter">
          <el-option v-for="item in list" :key="item.wdt_spec_no" :label="item.goods_name" :value="item.wdt_spec_no"/>
        </el-select>
        <el-input
          v-trim
          v-model="listQuery.disposeUserName"
          placeholder="处理人"
          clearable
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon="el-icon-search"
          @click="handleFilter"
        >搜索</el-button
        >
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :data="tableData"
        height="500px"
        border
        fit
        stripe
        highlight-current-row
        style="width:100%;"
        header-cell-class-name="headerstyle"
        @row-click="singleElection"
      >
        <el-table-column align="center" width="55" label="选择">
          <template slot-scope="scope">
            <el-radio
              v-model="templateSelection"
              :label="scope.row.launchId"
              class="radio"
            >&nbsp;</el-radio>
          </template>
        </el-table-column>
        <el-table-column v-for="(cloumn,index) in field_list" :key="index" :prop="cloumn.field_code" :label="cloumn.field_name"/>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getbrandList()"
      />
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </span>

    </el-dialog>
  </div>
</template>
<script>
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves' // Waves directive
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics' // 获取品牌
import Api from '@/api/mediaPromotion/promotionGoodsList'
import { GetBaseData } from '@/api/common'
import {
  GetPageList
} from '@/api/media'
export default {
  components: {
    Pagination
  },
  directives: { waves },
  data() {
    return {
      listQuery: {},
      baseInfo: {},
      list: [],
      total: 0,
      tableData: [],
      field_list: [],
      listLoading: false,
      dialogVisible: false,
      templateSelection: '',
      //   当前选择的行的数据
      checkList: [],
      brandList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {

    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_promote_authorize_type'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo.celeb_promote_authorize_type = response.data.res_content.celeb_promote_authorize_type.filter(v => v.action_flag === '1')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 打开弹框
     * @param {type}
     * @return {type}
     */
    openHandle() {
      this.dialogVisible = true
      this.listQuery = {
        page_size: 50,
        page_no: 1,
        workNo: '',
        nickName: '',
        brandCode: '',
        productId: '',
        disposeUserName: ''
      }
      this.handleFilter()
      this.getAllCelebPromoteBrand()
    },

    /**
     * @description: 获取品牌下拉数据源
     * @param {type}
     * @return {type}
     */
    getAllCelebPromoteBrand() {
      GetAllCelebPromoteBrand().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取推广商品下拉数据源
     * @param {type}
     * @return {type}
     */
    remoteMethod(query) {
      const params = {
        alias: query
      }
      Api.GetPromoteProductList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 多选
     * @param {type}
     * @return {type}
     */
    singleElection(row) {
      this.templateSelection = row.launchId
      this.checkList = this.tableData.filter((item) => item.launchId === row.launchId)
    },

    /**
     * @description: 保存
     * @param {type}
     * @return {type}
     */
    handleSubmit() {
      if (this.checkList && this.checkList[0]) {
        this.$emit('submit', this.checkList[0])
        this.dialogVisible = false
      } else {
        this.$message.error('请选择关联推广单')
      }
    },

    /**
     * @description: 搜索
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.templateSelection = ''
      this.checkList = []
      this.getList()
    },

    /**
     * @description: 获取表格数据
     * @param {type}
     * @return {type}
     */
    getList() {
      this.listLoading = true
      const params = {
        docModel: 'PromoteVidoAuthorizeApplyModule',
        queryName: 'GetPromotePayVidoAuthorizeList',
        query: {
          ...this.listQuery
        },
        page_no: this.listQuery.page_no,
        page_size: this.listQuery.page_size
      }
      GetPageList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.tableData = response.data.res_content.data_list
          this.field_list = response.data.res_content.field_conf.field_list
          this.total = response.data.res_content.total_count
        }
      }).finally(() => {
        this.listLoading = false
      })
    }
  }
}
</script>
