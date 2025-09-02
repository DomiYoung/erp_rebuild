<template>
  <div>
    <CommonList ref="commonList" :module-prop="modules" :doc-model-prop="docModel" @listRowClick="listRowClick"/>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
            <el-tab-pane label="预计账详情" name="details"/>
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <CommonTable
            ref="commonTable"
            :list="detailsList"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :is-show-index="true"
            :total="0"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
          />
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import Apis from '@/api/commonPage/commonList.js'
import { number_format, deepClone } from '@/utils/index'
export default {
  name: 'AccountingVoucher',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  props: {},
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      modules: 'nc',
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      docModel: 'AccountingVoucher'
    }
  },
  methods: {
    deepClone,
    number_format,
    /**
     * @description: 行点击事件
     * @param {Object} row - 当前行数据
     * @return {*}
     */
    listRowClick({ row }) {
      this.visible = true
      this.getDetailList(row)
    },

    /**
     * @description: 查询预计账明细列表
     * @param {Object} row 当前行数据
     * @return {*}
     */
    getDetailList(row) {
      const { id, business_type_code } = row
      this.detailsListLoading = true
      const params = {
        docModel: this.docModel,
        queryName: 'GetPreAccountingDetailList',
        page_size: 99999,
        page_no: 1,
        Query: {
          id,
          business_type_code
        }
      }
      const paramsObj = {
        module: this.modules,
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        const { res_status_code, res_content: { data_list, field_conf }, res_message } = res.data
        if (res_status_code === '0') {
          this.detailsList = data_list
          this.detailsFieldConf = field_conf
        } else {
          this.$message.error(res_message)
        }
      }).finally(() => {
        this.detailsListLoading = false
      })
    }
  }
}
</script>
