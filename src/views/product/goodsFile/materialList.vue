<!--
 * @Author: etong
 * @Date: 2023-10-19 10:20:46
 * @LastEditTime: 2025-04-08 16:52:36
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\product\goodsFile\materialList.vue
 * Think first, Program later
-->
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
        module-prop="erp"
        doc-model-prop="ProductMaterialMrp"
        @rightMenuOperation="rightMenuOperation"
      >
        <template slot="contextMenuListSlots">
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
            @click.native="toDetail()"
          >
            <span>查看</span>
          </el-dropdown-item>
        </template>
        <template slot="listTopRightOprSlots">
          <el-button
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            @click="handleImport()"
          >导 入</el-button>
        </template>
      </CommonList>

      <UploadTemplate
        ref="uploadTemplate"
        :max-files="1"
        template-code="ImportUpdateMrp"
        @submitFile="submitFile"
      />
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import UploadTemplate from '@/components/UploadTemplate'
import { ImportUpdateMrp } from '@/api/materialListing'
export default {
  name: 'ProductBrandList',
  components: { CommonList, UploadTemplate },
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
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      activeTableRow: {},
      uploadFormdata: {
        filePath: ''
      }
    }
  },
  activated() {
    this.$nextTick(() => {
      this.$refs['commonList']['commonTable'] && this.$refs['commonList']['commonTable'].doLayout()
    })
  },
  methods: {
    // 详情
    toDetail() {
      this.$router.push({
        path: '/product/materialDetail',
        query: {
          t: +new Date(),
          backUrl: 'materialList',
          id: this.activeTableRow.id,
          type: '2',
          businessType: 4
        }
      })
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 导入
     * @return {*}
     */

    /**
     * 导入
     */
    handleImport() {
      this.$set(this.uploadFormdata, 'filePath', '')
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * 导入
     * @param {String} path 文件路径
     * @param {String} fileName 文件名
     */
    submitFile(path) {
      this.$set(this.uploadFormdata, 'filePath', path)
      ImportUpdateMrp(this.uploadFormdata).then(res => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_message) {
            this.$message({
              type: 'warning',
              message: res.data.res_message
            })
          } else {
            this.$refs.commonList && this.$refs.commonList.getList()
            this.$message({
              type: 'success',
              message: '导入成功'
            })
          }
          this.$refs.uploadTemplate.handleClose()
        } else if (res.data.res_status_code === '99999') {
          this.$refs.uploadTemplate.submitErrorCb(res.data.res_content)
          return []
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    }

  }
}
</script>
