<template>
  <div class="">
    <div>
      <CommonList ref="commonList" :select-init="selectInit" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="nc" doc-model-prop="ZtcOtherOutOrder" @listRowClick="listRowClick">
        <template slot="multipleListTopBtns" slot-scope="multipleData">
          <el-button v-waves class="filter-item " @click="handlePush(multipleData.scopeData)">推送</el-button>
        </template>
        <template slot="contextMenuListSlots" slot-scope="slotProps">
          <el-dropdown-item v-if="slotProps.scopeRow.status !== 1" size="mini" icon="el-icon-check" loading @click.native="handleSaveOutOrderPrice(slotProps)">
            <span>设置财务成本</span>
          </el-dropdown-item>

          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(slotProps)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>

    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="设置财务成本" width="800px">
      <el-form ref="formdata" :model="formdata" label-position="right" label-width="120px">
        <div class="head">
          <div>出库单号:{{ formdata.sourcecode }}</div>
          <div>总数量:{{ totalNum }}</div>
          <div>总金额:{{ formdata.totalmony }}</div>
        </div>
        <el-table
          id="goodDetail"
          ref="table1"
          :key="999"
          :data="formdata.detail_list"
          class="tableStyle3 goodDetail"
          border
          max-height="500"
          fit
          stripe
          highlight-current-row
        >
          <el-table-column label="货品编码" prop="goods_no" align="left" width="120"/>
          <el-table-column label="货品名称" prop="nc_goods_name" align="left" />
          <el-table-column label="出库数量" prop="num" align="left" width="130" />
          <el-table-column :render-header="renderHeader" label="单价" prop="ntaxprice" align="left" width="120">
            <template slot-scope="scope">
              <el-input
                v-trim
                v-model="scope.row.ntaxprice "
                oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d{2}).*$/, '$1$2.$3').replace(/^\./g, '')"
                size="mini"
                @focus="focus($event)"
                @change="handlePricechange(scope.row)"
              />
            </template>
          </el-table-column>
          <el-table-column label="金额" prop="total_amount" align="left" width="130" />

        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="saveLoading" type="primary" @click="handleSubmit()">保存</el-button>
      </div>
    </el-dialog>

    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="body" class="table-wrapper">
          <CommonTable
            ref="commonTable"
            :list="list"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :total="total"
            :list-loading="detailsListLoading"
            :selection="false"
            field-conf-method="ZtcOtherOutOrder.nc_postdata_Detail_tbl.GetPageList"
          />
        </div>
      </BottomPopover>

    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import BottomPopover from '@/components/BottomPopover'
import Log from '@/components/Log'
import {
  SaveOutOrderPrice,
  PushZtcOutOrderToNC
} from '@/api/ztcTransferIoCheck'
export default {
  name: 'ZtcOtherOutOrderTableList',
  components: {
    CommonList,
    CommonTable,
    BottomPopover,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      visible: false,
      total: 0,
      list: [],
      detailsListLoading: false,
      field_conf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      dialogVisible: false,
      loading: false,
      formdata: {
        detail_list: []
      },
      saveLoading: false,
      totalNum: 0,
      logData: {},
      isCustom: true

    }
  },
  computed: {},
  watch: {

    // 监听明细表
    'formdata.detail_list': {
      handler: function(newVal, oldVal) {
        if (newVal) {
          const result = newVal.reduce((amt, item) => {
            amt += item.ntaxprice * item.num
            return amt
          }, 0)
          this.$set(this.formdata, 'totalmony', result)
        }
      },
      deep: true
    }

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    const id = this.$route.query.id
    if (id) {
      this.$refs['commonList'].listQuery.id = id
    }
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    listRowClick(data) {
      this.visible = true
      this.getList(data.row)
    },
    /**
     * @description: 获取货品明细
     * @param {*} id
     * @param {*}
     * @return {*}
     */
    getList(row) {
      this.detailsListLoading = true
      const queryData = {
        DocModel: 'ZtcOtherOutOrder',
        'queryName': 'ZtcOtherOutOrderDetail',
        Query: {
          id: row.id
        }
      }
      const params = {
        module: 'nc',
        params: { ...queryData }
      }
      Apis.GetList({
        ...params
      }).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          const { res_content } = response.data
          this.list = res_content
          this.$set(this.formdata, 'detail_list', res_content)
          this.totalNum = res_content.reduce((amt, item) => {
            amt = amt + item.num
            return amt
          }, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 设置财务成本
     * @param {*} id
     * @param {*}
     * @return {*}
     */

    handleSaveOutOrderPrice(row) {
      this.formdata = row.scopeRow
      this.getList(row.scopeRow)
      this.dialogVisible = true
    },

    /**
       * @description:表格内容填写
       * @param {type}
       * @return {type}
       */

    focus(event) {
      event.currentTarget.select()
    },

    handlePricechange(row) {
      this.$set(row, 'total_amount', row.num * row.ntaxprice || 0)
    },

    /**
     * @description: 保存
     * @param {*}
     * @return {*}
     */
    handleSubmit() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          const params = {
            id: this.formdata.id,
            totalmony: this.formdata.totalmony,
            detail_list: this.formdata.detail_list
          }
          this.saveLoading = true
          SaveOutOrderPrice(params).then(response => {
            this.saveLoading = false
            this.dialogVisible = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },

    /**
       * @description:表格可编辑图标
       * @param {type}
       * @return {type}
       */
    renderHeader(h) {
      return (
        <div>
          <i class='el-icon-edit' style='font-size: 14px;'></i>
          <span>单价</span>
        </div>
      )
    },

    /**
     * @description: 推送成功状态不可勾选
     * @param {*} 'status = 1'
     * @return {*}
     */

    selectInit(row, index) {
      if (row.status === 1) {
        return false
      } else {
        return true
      }
    },

    /**
       * @description:推送
       * @param {type}
       * @return {type}
       */

    handlePush(multipleData) {
      const result = multipleData.map(item => item.id)
      const params = {
        ids: result
      }
      PushZtcOutOrderToNC(params).then(response => {
        this.saveLoading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
       * @description:打开操作日志
       * @param {type}
       * @return {type}
       */
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'nc_postdata_tbl',
          serviceCode: 'doc'
        }
      }
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.head{
  width: 80%;
  font-size: 15px;
  display: flex;
  justify-content: space-between
}
.goodDetail{
  margin-top: 10px;
}
</style>
