<template>
  <div class="">
    <div>
      <div>
        <CommonList
ref="commonList"
:table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'"
module-prop="nc"
doc-model-prop="NcHandMadeReceivable"
@listRowClick="listRowClick" >
          <!-- <template slot="multipleListTopBtns">
            <el-button v-waves class="filter-item " type="primary" @click="handlePack('PackageDataByIds')">打包</el-button>
            <el-button v-waves class="filter-item " type="primary" @click="handlePack('PostHandMadeData')">推送</el-button>
          </template> -->
        </CommonList>
      </div>
      <div slot="listCustomeSlot">
        <BottomPopover
v-if="visible"
ref="BottomPopover"
:visible.sync="visible"
:height.sync="bottomPopoverHeight"
:client-height.sync="clientHeight">
          <div slot="header">
            <el-tabs
v-trim
v-model="activeTabName"
class="topTab"
type="border-card">
              <el-tab-pane label="详情" name="details"/>
            </el-tabs>
          </div>
          <div slot="body" class="table-wrapper">
            <CommonTable
              ref="commonTable"
              :list="detailsList"
              :offset-y="clientHeight-80"
              :height="bottomPopoverHeight-30"
              :total="total"
              :table-key="activeTabName"
              :field-conf="detailsFieldConf"
              :list-loading="detailsListLoading" />
          </div>
        </BottomPopover>
      </div>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import Apis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import {
  PostHandMadeData,
  PackageDataByIds
} from '@/api/systemOperation'
export default {
  name: 'NcManualAdjustmentReceivable',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'NcHandMadeReceivable',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      module: 'nc',
      activeTabRow: {},
      multipleSelection: [],
      apiList: {
        'PostHandMadeData': PostHandMadeData,
        'PackageDataByIds': PackageDataByIds
      },
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailApiList: {
        'details': Apis.GetDocumentPageList
      },
      queryName: 'NchandmadeDetails'
    }
  },
  computed: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    listRowClick(data) {
      this.activeTabName = 'details'
      this.activeTabRow = deepClone(data.row)
      this.activeTabRow.normal_pack_ids ? this.getDetailList() : this.visible = false
    },
    // 打包、推送
    handlePack(name) {
      const formInstance = this.$refs['commonList']
      this.multipleSelection = formInstance.multipleData
      let idList = []
      idList = this.multipleSelection.map(item => item.id)
      this.apiList[name]({ idList }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDetailList() {
      this.visible = true
      let params = {}
      const queryData = {
        DocModel: this.docModel,
        QueryName: this.queryName,
        Query: {
          post_data_id: this.activeTabRow.normal_pack_ids
        },
        ...this.listQuery
      }
      params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName] && this.detailApiList[this.activeTabName](params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content.field_conf
          this.detailsList = response.data.res_content.data_list
          if (this.$refs.commonTable) this.$refs.commonTable.doLayout()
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
