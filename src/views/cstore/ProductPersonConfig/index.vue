<!--
 * @Descripttion: 产品人员信息配置
 * @Author: etong
 * @Date: 2023-06-20 17:25:45
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-03-25 13:44:01
-->
<template>
  <div>
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="ProductPersonConfig" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          @click="handleImport()">导 入</el-button>
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <UploadTemplateDetail
      ref="uploadTemplateDetail"
      :max-files="1"
      temp_code ="ProductPersonConfigImport"
      @submitFile="refresh"
    />
    <!-- 变更记录弹框 -->
    <el-dialog
      v-if="dialogContentVisible"
      :visible.sync="dialogContentVisible"
      :append-to-body="true"
      title="变更记录"
      width="70%">
      <!-- 表格 -->
      <CommonTable
        ref="table"
        :total="total"
        :list="list"
        :field-conf="field_conf"
        :list-loading="listLoading"
        height="500px"
        @refresh="handleChangeContent">
        <template slot="action" slot-scope="scope">
          <i class="el-icon-edit  icon-area" aria-disabled="true" @click="handleEditBtn(scope.row)"></i>
        </template>
      </CommonTable>
    </el-dialog>
    <!-- 变更记录修改 -->
    <ContentCom ref="ContentCom" :id="id" @submitForm="submitForm"/>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import UploadTemplateDetail from '@/components/UploadTemplateDetail'
import waves from '@/directive/waves'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import Apis from '@/api/commonPage/commonList.js'
import ContentCom from './components/ContentCom'

export default {
  name: 'ProductPersonConfig',
  components: {
    CommonList,
    CommonTable,
    UploadTemplateDetail,
    ContentCom
  },
  directives: {
    waves
  },
  data() {
    return {
      activeTableRow: {},
      dialogContentVisible: false,

      listQuery: {
        page_size: 50,
        page_no: 1
      },

      total: 0,
      list: [],
      brandList: [],
      field_conf: {},
      listLoading: false,
      id: null

    }
  },
  methods: {
    checkPermissionByMeta,
    handleCreate() {
      this.$refs.commonList.$refs.commonListSearch.handleCreate()
    },
    refresh() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },
    handleImport() {
      this.$refs.uploadTemplateDetail.handleOpen()
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$refs.commonList && this.$refs.commonList.handleOpenDetail(row)
    },
    // 变更记录
    handleChangeContent(data = {}) {
      this.dialogContentVisible = true
      this.listLoading = true
      const { page_size, page_no } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'erp',
        params: {
          DocModel: 'ProductPersonConfigHistory',
          queryName: 'GetPropertyConfigHistory',
          Query: {
            master_id: this.activeTableRow.id
          },
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (+res.data.res_status_code === 0) {
          const { field_conf, data_list, total_count } = res.data.res_content
          this.total = total_count
          this.field_conf = field_conf
          this.list = data_list
        }
      }).finally(() => {
        this.listLoading = false
      })
    },
    // 编辑
    handleEditBtn(row) {
      this.id = row.id
      this.$refs.ContentCom.openHandle()
    },
    // 保存
    submitForm(formdata) {
      this.handleChangeContent()
    }

  }

}
</script>

