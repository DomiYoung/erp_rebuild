<template>
  <div class="">
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="ZtcStockInventorySku">
      <!-- <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item " type="primary" @click="handleInport()">导 入</el-button>
      </template> -->
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-check" loading @click.native="handleOpenDetail(slotProps)">
          <span>查看明细</span>
        </el-dropdown-item>
      </template>

    </CommonList>

    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" :title="titleName" width="1000px">
      <el-form ref="importForm" :model="importForm" label-position="right" label-width="120px">
        <el-form-item label-width="10px">
          <el-date-picker
            v-trim
            v-model="importForm.statistic_date"
            type="month"
            disabled
            placeholder="日期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 200px;"/>
        </el-form-item>
      </el-form>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        height="50vh"
        @refresh="getList"
      >
        <template slot="exception_status" slot-scope="scope">
          <tag :scene="scope.row.exception_status_style">{{ scope.row.exception_status_name }}</tag>
        </template>
      </CommonTable>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Apis from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'

export default {
  name: 'ZtcStockInventorySkuTableList',
  components: {
    CommonList,
    CommonTable

  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      dialogUploadVisible: false,
      importForm: {},
      loading: false,
      dialogOtherVisible: false,
      rowObject: {},
      titleName: '',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: ''
      },
      list: [],
      total: 0,
      listLoading: false, // 加载loading
      field_conf: {}

    }
  },
  computed: {

  },
  watch: {
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // this.getInfo()
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    handleOpenDetail(row) {
      this.titleName = `查看明细：${'【' + row.scopeRow.oak_spec_no + '】' + row.scopeRow.nc_goods_name}`
      this.rowObject = row.scopeRow
      this.dialogUploadVisible = true
      this.importForm.statistic_date = row.scopeRow.statistic_date_ym
      this.getList()
    },
    /**
     * @description: 获取页面列表数据
     * @param {*} id
     * @param {*} offset 偏移量
     * @return {*}
     */
    getList() {
      this.listLoading = true
      // const { type, modular_key } = this.$route.query
      const { delete_ids, ...listQuery } = this.listQuery
      const queryData = {
        DocModel: 'ZtcStockInventoryDetailForSku',
        ...listQuery,
        Query: {
          statistic_date_ym: this.rowObject.statistic_date_ym,
          oak_spec_no: this.rowObject.oak_spec_no,
          org_code: this.rowObject.org_code
        }
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      Apis.GetDocumentPageList({
        ...params
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
