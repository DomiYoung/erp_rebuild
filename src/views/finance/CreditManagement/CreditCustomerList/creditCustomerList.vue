<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        :table-height="
          visible
            ? 'calc(100vh - ' + (bottomPopoverHeight + 200) + 'px)'
            : '72vh'
        "
        module-prop="nc"
        doc-model-prop="Quota"
        @rightMenuOperation="rightMenuOperation"
      >
        <template slot="contextMenuListSlots">
          <el-dropdown-item
            size="mini"
            @click.native="toMgmDetailsList()"
          >
            <span>查看明细</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            @click.native="toOverdueDetailsList()"
          >
            <span>查看逾期</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="activeTableRow.status!==-1"
            size="mini"
            @click.native="terminalCredit()"
          >
            <span>终止合作</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="activeTableRow.status===-1"
            size="mini"
            @click.native="toTerminalDetail()"
          >
            <span>查看终止情况</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>
    <el-dialog
      :visible.sync="dialogVisible"
      append-to-body
      title="终止合作"
      width="30%">
      <el-form :model="formData" label-width="100px" >
        <el-form-item label="说明">
          <el-input v-model="formData.remark" placeholder="备注" rows="3" type="textarea"/>
        </el-form-item>
        <el-form-item label="附件上传" class="upload-item">
          <UploadFile
            id="logo"
            :files="formData.appendixList"
            :accepted-files="'.jpg,.gif,.png,.pdf,.doc'"
            :max-files="9999"
            :version="2"
            @changeFileList="changeFiles"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="terminalCooperate">提交</el-button>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </span>
    </el-dialog>
    <el-dialog
      :visible.sync="terminalDialogVisible"
      append-to-body
      title="终止记录"
      width="30%">
      <el-form :model="formDataTerminal" label-width="100px" >
        <el-form-item label="操作人">
          <span class="special">{{ formDataTerminal.create_user_name }}</span>
        </el-form-item>
        <el-form-item label="操作时间">
          <span class="special">{{ parseTime(formDataTerminal.create_time) }}</span>
        </el-form-item>
        <el-form-item label="说明">
          <span class="special">{{ formDataTerminal.remark }}</span>
        </el-form-item>
        <el-form-item label="附件上传">
          <UploadFile
            id="logo"
            :files="formDataTerminal.appendixList"
            :accepted-files="'.jpg,.gif,.png,.pdf,.doc'"
            :max-files="9999"
            :version="2"
            :is-allow="false"
            class="special"
            @changeFileList="changeFiles"
          />
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>

import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
import FormApis from '@/api/commonPage/commonForm.js'
import { StopCooprate } from '@/api/financeChapter2'
import { parseTime } from '@/utils/index'
export default {
  name: 'CreditApplyList',
  components: { AdvancedSearch, CommonList, BottomPopover, CommonTable, UploadFile },
  data() {
    return {
      dialogVisible: false,
      terminalDialogVisible: false,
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
      invoice_url: [],
      list: [],
      LabelList: [],
      brandList: [],
      activeNames: ['1'],
      properties: {},
      baseInfo: {
        provider_credit_change_status: []
      },
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      activeTableRow: {},
      formData: {
        id: null,
        appendixList: []
      },
      formDataTerminal: {}
    }
  },
  mounted() {
    if (sessionStorage.getItem(this.$route.name)) {
      sessionStorage.removeItem(this.$route.name)
    }
    const { archive_name = '', shop_no = '' } = this.$route.query
    this.$refs['commonList'].listQuery.archive_name = archive_name
    this.$refs['commonList'].listQuery.shop_no = shop_no
  },
  beforeDestroy() {
    if (sessionStorage.getItem(this.$route.name)) {
      sessionStorage.removeItem(this.$route.name)
    }
  },
  methods: {
    parseTime,
    toMgmDetailsList() {
      const { archive_name, shop_no } = this.activeTableRow
      this.$router.push({
        path: '/finance/creditManageList',
        query: {
          t: +new Date(),
          archive_name,
          shop_no
        }
      })
    },
    toOverdueDetailsList() {
      const { archive_name, shop_no } = this.activeTableRow
      this.$router.push({
        path: '/finance/creditOverdueDetailsList',
        query: {
          t: +new Date(),
          archive_name,
          shop_no
        }
      })
    },
    // 终止合作
    toTerminalDetail() {
      const queryData = {
        docModel: 'QuotaLog',
        id: this.activeTableRow.id,
        queryName: 'QuotaLog'
      }
      const params = {
        module: 'nc',
        params: { ...queryData }
      }
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.formDataTerminal = res.data.res_content.info
          this.terminalDialogVisible = true
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 查看终止记录
    terminalCooperate() {
      const params = { id: this.activeTableRow.id, ...this.formData }
      StopCooprate(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.dialogVisible = false
          this.$message({
            type: 'success',
            message: response.data.res_message
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeFiles(i) {
      this.formData.appendixList = i
    },
    terminalCredit() {
      const { amount, available_amount, id } = this.activeTableRow
      if (available_amount === amount) {
        this.formData.id = id
        this.dialogVisible = true
      } else {
        this.$alert('该客户未完成所有回款，无法终止合作', '警告', {
          showConfirmButton: false
        }).catch(() => {})
      }
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    }
  }
}
</script>
<style lang='scss' scoped>
.upload-item{
  min-height:120px
}
.special{
padding-left: 30px;
}

</style>
