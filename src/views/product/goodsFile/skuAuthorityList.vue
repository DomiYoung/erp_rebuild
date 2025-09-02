<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        module-prop="erp"
        doc-model-prop="NewSKU"
        @handleGetListCb="handleGetListCb"
        @openListLoading="openListLoading"
      >
        <template slot="listTopRightOprSlots">
          <div :key="'businessPage_listTopRightOprSlots'" class="button-container">
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              @click="handleImport()">导 入</el-button>
          </div>
        </template>
        <template slot="tableListSlots">
          <CommonTable
            ref="table"
            :list="list"
            :total="total"
            :list-loading="listLoading"
            :height="
              visible
                ? 'calc(100vh - ' + (bottomPopoverHeight + 200) + 'px)'
                : ((tableHeight - 30) +'px')
            "
            :field-conf="field_conf"
            @refresh="getList"
            @rowClick="rowClick"
            @rightMenuOperation="rightMenuOperation"
          >
            <template slot-scope="slotProps" :slot="'wdt_spec_no'">
              <div class="flex_between_center">
                <el-link
                  type="primary"
                  style="line-height:16px;vertical-align: baseline;"
                  @click="toDetail(slotProps.row)"
                >
                  {{ slotProps.row.wdt_spec_no }}
                </el-link>
                <i v-if="slotProps.row.approval_result==1" class="el-icon-success minuscolor" title="已审核并推送nc"></i>
              </div>
            </template>
          </CommonTable>
        </template>
      </CommonList>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="toDetail(activeTableRow)"
        >
          <span>查看</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item
          :disabled="activeTableRow.approval_result==1?true:false"
          size="mini"
          icon="el-icon-check"
          @click.native="handleCheck(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="SKUImport"
      @submitFile="ImportHandler"
    />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import commonApi from '@/api/commonPage/commonList'
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
import UploadTemplate from '@/components/UploadTemplate'
import waves from '@/directive/waves' // Waves directive
import {
  ProductServiceCategoryApproval,
  ImportSku
} from '@/api/product'
export default {
  name: 'SkuList',
  directives: { waves },
  components: { AdvancedSearch, CommonList, CommonTable, Contextmenu, UploadTemplate },
  mixins: [resizableTableMixin],
  data() {
    return {
      visible: false,
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      LabelList: [],
      brandList: [],
      activeNames: ['1'],
      properties: {},
      baseInfo: {
        provider_credit_change_status: []
      },
      field_conf: {},
      clientHeight: 680,
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      activeTableRow: {},
      module: 'erp',
      bottomPopoverHeight: 0
    }
  },
  methods: {
    // 打开查询时的列表loading
    openListLoading() {
      this.listLoading = true
    },
    handleCheck(item) {
      this.$confirm('确认审核通过并推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            instance.confirmButtonText = '执行中...'
            ProductServiceCategoryApproval({
              goods_no: this.activeTableRow.goods_no,
              approval_result: 1
            }).then(response => {
              if (response.data.res_status_code == 0) {
                instance.confirmButtonLoading = false
                this.$message({
                  type: 'success',
                  message: '审核成功'
                })
                this.getList()
                done()
              } else {
                done()
                instance.confirmButtonLoading = false
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else {
            done()
          }
        }
      })
        .then(() => {
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    getList(data = {}) {
      this.$refs.commonList && this.$refs.commonList.getList(data)
    },
    // 回调
    handleGetListCb(data) {
      this.field_conf = data.fieldConf
      this.total = data.total
      this.list = data.list
      // 查询需重置分页
      if (this.$refs['commonList'].listQuery.page_no === 1) {
        this.$refs['table'].listQuery.page_no = 1
        this.listLoading = false
      } else {
        this.listLoading = false
      }
    },
    /**
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    rowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
    },
    // 右键操作
    rightMenuOperation(data) {
      // 右键点击打开菜单
      const { row, column, event } = data
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 详情
    toDetail(row) {
      this.activeTableRow = row || this.activeTableRow
      this.$router.push({
        path: '/product/skuAuthorityDetail',
        query: {
          t: +new Date(),
          backUrl: 'skuAuthorityList',
          id: this.activeTableRow.id,
          type: '2'
        }
      })
    },
    listRowClick(data) {
      this.activeTabRow = data.row
      this.getDetailList(this.activeTabRow.id)
      this.visible = true
    },
    getDetailList(id) {
      const data = {
        module: this.module,
        params: { DocModel: 'NewSKU', queryname: 'NewGetSKUDetail', Query: { series_id: id }}
      }
      commonApi.GetDocumentPageList(data).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          this.detailsFieldConf = res.data.res_content.field_conf
          this.detailsList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 导入
     * @return {*}
     */
    handleImport() {
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: sku导入
     * @param {*} path
     * @return {*}
     */
    ImportHandler(file_path) {
      ImportSku({
        filePath: file_path
      }).then((res) => {
        this.handleImportResponse(res)
      }).then()
    },
    handleImportResponse(res) {
      const { res_content, res_message, res_status_code } = res.data
      if (res_status_code === '0') {
        this.$message({
          type: 'success',
          message: '处理成功'
        })
        this.$refs.uploadTemplate.handleClose()
        this.$refs.commonList && this.$refs.commonList.getList()
      } else if (res_status_code === '99999') {
        this.$refs.uploadTemplate.submitErrorCb(res_content)
      } else {
        this.$message.error(res_message)
      }
    }
  }
}
</script>
