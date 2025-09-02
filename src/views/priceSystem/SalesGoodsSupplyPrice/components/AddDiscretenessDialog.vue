<template>
  <el-dialog title="选择组合装货品" :visible.sync="visible" width="50%" :close-on-click-modal="false" append-to-body>
    <el-form ref="listQuery" :inline="true" :model="listQuery">
      <el-form-item prop="brand_code">
        <el-select v-model="listQuery.brand_code" v-trim :remote-method="remoteBrand" class="filter-item" placeholder="请选择品牌" clearable remote filterable>
          <el-option v-for="item in brandList" :key="item.strKey" :label="item.strKey" :value="item.strValue" />
        </el-select>
      </el-form-item>
      <el-form-item prop="suite_no">
        <el-input v-model="listQuery.suite_no" class="filter-item wth_150" clearable placeholder="组合货品编码" />
      </el-form-item>
      <el-form-item prop="suite_name">
        <el-input v-model="listQuery.suite_name" class="filter-item wth_150" clearable placeholder="组合货品名称" />
      </el-form-item>
      <el-form-item prop="wdt_goods_no">
        <el-input v-model="listQuery.wdt_goods_no" class="filter-item wth_150" clearable placeholder="货品明细编码" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getList">查询</el-button>
        <el-button type="primary" @click="handleSyncGoods">同步组合货品</el-button>
      </el-form-item>
    </el-form>

    <CommonTable
      ref="table"
      :height="300"
      :list-query="listQuery"
      :list="formdata.detail_list"
      :selection="true"
      :total="total"
      :list-loading="listLoading"
      field-conf-method="GetGoodsSuitesChoosePageList"
      @getSelectionData="getSelectionData"
      @refresh="getList"
    />

    <div slot="footer" class="dialog-footer">
      <span style="float: left">已选择 {{ multipleSelection.length }} 个货品</span>
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </div>

    <!-- 同步组合货品弹框 -->
    <el-dialog title="同步组合货品" :visible.sync="syncDialogVisible" width="50%" append-to-body>
      <el-form ref="syncForm" :model="syncForm" :rules="syncRules" label-position="right" label-width="120px">
        <el-form-item label="来源系统" prop="system_name">
          <el-input v-model="syncForm.system_name" class="filter-item " disabled style="width: 200px;" />
        </el-form-item>
        <el-form-item label="组合商品编码" prop="suite_no">
          <el-input
            v-model="syncForm.suite_no"
            class="filter-item "
            style="width: 200px;"
            placeholder="请输入组合商品编码"
            @blur="blurHandle"
          />
        </el-form-item>
      </el-form>

      <CommonTable
        ref="table"
        :height="400"
        :list="tableData"
        :total="0"
        :list-loading="listTableLoading"
        field-conf-method="GetGoodsSuitesSupplyDetailList"
      />

      <div slot="footer" class="dialog-footer">
        <el-button @click="syncDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSyncConfirm">确定</el-button>
      </div>
    </el-dialog>
  </el-dialog>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { SyncSuiteBySuiteNo } from '@/api/eeTaxCut/taxCutWdtPackagesManag'
import { EexcuteDataSource } from '@/api/system'
export default {
  name: 'AddDiscretenessDialog',
  components: {
    CommonTable
  },
  mixins: [commonMixin],
  data() {
    return {
      visible: false,
      listQuery: {
        brand_code: '',
        suite_no: '',
        suite_name: '',
        wdt_goods_no: '',
        goodsType: '',
        page_size: 50,
        page_no: 1
      },
      formdata: {
        detail_list: []
      },
      total: 0,
      listLoading: false,
      brand_codeOptions: [], // 品牌选项，需要从接口获取
      tableData: [],
      listTableLoading: false,
      baseInfo: {},
      multipleSelection: [],
      // 同步弹框数据
      syncDialogVisible: false,
      syncForm: {
        system_name: '旺店通旗舰版',
        suite_no: ''
      },
      syncRules: {
        sourceSystem: [{ required: true, message: '请选择来源系统', trigger: 'change' }],
        suite_no: [{ required: true, message: '请输入组合商品编码', trigger: 'blur' }]
      },
      syncTableData: [],
      brandList: [] // 品牌列表
    }
  },
  created() {
    // 初始化品牌选项
    this.getInfo()
  },
  methods: {
    // 获取基础下拉数据
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('alipay_platform_type')
    },

    remoteBrand(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetBrandListForRemote',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.brandList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    // 打开弹框
    open(filter_ids) {
      this.listQuery.filter_ids = filter_ids || ''
      this.visible = true
      this.getList()
    },
    // 获取初始数据
    async getList() {
      this.listLoading = true
      try {
        const PageInfo = {
          page_size: 50,
          page_no: 1
        }
        // 销售渠道下拉列表
        const params = {
          module: 'sales',
          docModel: 'GoodsSuites',
          queryName: 'GetGoodsSuitesChoosePageList',
          Query: {
            ...this.listQuery
          },
          ...PageInfo
        }
        const res = await this.GetPageTurnList(params)
        if (res.data_list && res.data_list.length) {
          this.formdata.detail_list = res.data_list || []
          this.total = res.total_count
        } else {
          this.formdata.detail_list = []
          this.total = 0
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (error) {
        console.error('获取数据失败:', error)
      } finally {
        this.listLoading = false
      }
    },
    // 选择变化
    getSelectionData(val) {
      this.multipleSelection = val
    },
    // 打开同步弹框
    handleSyncGoods() {
      this.syncForm.suite_no = ''
      this.tableData = []
      this.syncDialogVisible = true
    },

    // 确认同步
    async handleSyncConfirm() {
      try {
        this.syncDialogVisible = false
        this.getList() // 刷新主表格数据
        this.$message.success('同步成功')
      } catch (error) {
        console.error('同步失败:', error)
      }
    },
    // 取消
    handleCancel() {
      this.visible = false
    },
    // 确认选择
    async handleConfirm() {
      if (this.multipleSelection.length === 0) {
        this.$message.warning('请选择货品')
        return
      }
      try {
        const suite_no = this.multipleSelection.map(item => item.suite_no).join(',')
        const list = await this.getTableList(suite_no)
        this.$emit('confirm', list)
        this.visible = false
      } catch (error) {
        console.error('获取数据失败:', error)
        this.$message.error('获取数据失败')
      }
    },

    // 失去焦点
    blurHandle() {
      this.listTableLoading = true
      SyncSuiteBySuiteNo({ suite_no: this.syncForm.suite_no }).then(async response => {
        if (response.data.res_status_code === '0') {
          const list = await this.getTableList(this.syncForm.suite_no)
          this.tableData = list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getTableList(suite_no) {
      try {
        const PageInfo = {
          page_size: 50,
          page_no: 1
        }
        // 销售渠道下拉列表
        const params = {
          module: 'sales',
          docModel: 'GoodsSuites',
          queryName: 'GetGoodsSuitesSupplyDetailList',
          Query: {
            suite_no: suite_no
          },
          ...PageInfo
        }
        const res = await this.GetPageTurnList(params)
        if (res.data_list && res.data_list.length) {
          return Promise.resolve(res.data_list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (error) {
        console.error('获取数据失败:', error)
      } finally {
        this.listTableLoading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
