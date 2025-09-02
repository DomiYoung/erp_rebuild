import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetBaseData, GetBaseDataInt } from '@/api/common'
import Api from '@/api/platformRecharge/index'
export default {
  mixins: [commonMixin],
  data() {
    return {
      baseInfo: {},
      celePlateformCodeList: [],
      taxRateList: [],
      GetServiceContentMBList: [],
      GetServiceContentZBValueList: [],
      GetAbroadContentList: []
    }
  },
  methods: {
    async infoMixin() {
      // 子组件所需int下拉数据源获取
      GetBaseDataInt({
        codetypes:
          'celeb_work_purchase_type,celeb_channel_cooperation_type,celeb_work_purpose_type,celeb_work_cooperation_type,celeb_work_platform_type,celeb_promote_authorize_type,celeb_work_has_link_type,celeb_promote_project_tbl.project_type,common_bool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = { ...this.baseInfo, ...response.data.res_content }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 子组件所需string下拉数据源获取
      GetBaseData({
        codetypes: 'celeb_service_provider_calculate_type,platform_level,cele_plateform_code,celeb_promote_service_exec_sku,celeb_promote_service_zb_sku,celeb_promote_settlement_type,currency,celeb_promote_content_angle_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.celePlateformCodeList = response.data.res_content.cele_plateform_code
          this.baseInfo = { ...this.baseInfo, ...response.data.res_content }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 获取税率
      Api.GetTaxList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.taxRateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getServiceContent(row) {
      // 直播类型不传币种
      let Query = {}
      if (row.project_type === 2) {
        Query = {
          currency: row.standard_currency
        }
      }
      // 获取服务内容
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteServiceContentConfigModule',
        queryName: 'GetServiceContentConfigKeyValueList',
        Query
      }
      // 目标：GetServiceContentMBList  直播：GetServiceContentZBValueList
      // 根据goods_no是否为JCWL24000041，JCWL24000038 过滤数据  GetServiceContentZBValueList只包含这两个goods_no，GetServiceContentMBList包含其他的
      const resList = await this.GetPageList(params)
      this.GetServiceContentMBList = row.standard_currency === 'CNY' ? resList.filter(item => !['JCWL24000041', 'JCWL24000038'].includes(item.goods_no)) : resList
      this.GetServiceContentZBValueList = resList.filter(item => ['JCWL24000041', 'JCWL24000038'].includes(item.goods_no))
    }
  }
}
