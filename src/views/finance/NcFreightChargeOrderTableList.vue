<template>
  <div class="">
    <div>
      <CommonList ref="commonList" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="nc" doc-model-prop="NcFreightChargeOrder" @listRowClick="listRowClick"/>
    </div>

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
            field-conf-method="Jinjia.NC.API.FreightChargeController.GetFreightOrderDetailList"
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
import BottomPopover from '@/components/BottomPopover'
import {
  FreightChargeDetails // 运费挂账明细
} from '@/api/finance'
export default {
  name: 'NcFreightChargeOrderTableList',
  components: {
    CommonList,
    CommonTable,
    BottomPopover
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
      clientHeight: 680

    }
  },
  computed: {},
  watch: {

  },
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
      this.visible = true
      this.getList(data.row)
    },
    /**
     * @description: 获取运费挂账明细
     * @param {*} id
     * @param {*}
     * @return {*}
     */
    getList(row) {
      console.log(row)
      FreightChargeDetails({ ChargeId: row.id }).then(res => {
        if (+res.data.res_status_code === 0) {
          const list = res.data.res_content
          this.list = list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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
