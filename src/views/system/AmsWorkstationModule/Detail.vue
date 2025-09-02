<template>
  <div>
    <CommonDetailHeader
      ref="CommonDetailHeader"
      :page-data-params="parentPageDataParams"
      :can-edit="canEdit"
      :is-show-dropdown="canEdit"
      :can-submit-review="canEdit"
      :can-copy-data="true"
      :can-export-data="true"
      :can-delete-data="canEdit"
      go-to-edit-path="tobSalesSettlementEdit"
      @submitForm="submitForm"
    >
      <template slot="contentInfoSlot">
        <AddSettlementInfo
          ref="AddSettlementInfo"
          :obj-data="formdata"
          :order-flag="orderFlag"
          @validateForm="handleValidForm"
        />
      </template>
    </CommonDetailHeader>
  </div>
</template>

<script>
import CommonDetailHeader from '@/components/CommonDetailHeader'
import commonMixin from '@/utils/mixins/commonMixin.js'
import AddSettlementInfo from './components/AddSettlementInfo.vue'
import { deepClone } from '@/utils/index'
import { saveWorkstations } from '@/api/system'
export default {
  name: 'Detail',
  components: {
    CommonDetailHeader,
    AddSettlementInfo
  },
  mixins: [commonMixin],
  data() {
    return {
      detailId: this.$route.query.id,
      orderFlag: this.$route.query.type,
      formdata: {
        area_id: '',
        workstation_name: '',
        description: ''
      }
    }
  },
  computed: {
    // 编辑权限
    canEdit() {
      return +this.formdata.status === 0
    }
  },

  created() {
    // 公共方法需要的参数
    this.parentPageDataParams = {
      fetchSingle: false, // 是否需要调用 getSingleById
      fetchList: false // // 是否需要调用 getPageList
    }
  },
  methods: {

    /**
     * @description: 保存事件
     * @return {*}
     */
    submitForm() {
      if (this.$refs.AddSettlementInfo) {
        this.$refs.AddSettlementInfo.validateForm()
      }
    },

    /**
     * @description: 保存回调事件
     * @param {*} originalFormData - 主表数据
     * @return {*}
     */
    async handleValidForm(originalFormData) {
      // 调用父组件CommonDetailHeader保存方法
      const formdata = deepClone(originalFormData)
      saveWorkstations({ ...formdata })
        .then(res => {
          if (res.data.res_status_code === '0') {
            this.$message.success('保存成功')
            // 返回上一页
            this.$router.go(-1)
          } else {
            this.$message.error(res.data.res_message)
          }
        })
        .catch(err => {
          console.error(err)
          this.$message.error('保存失败，请稍后再试')
        })
    }

  }
}
</script>
