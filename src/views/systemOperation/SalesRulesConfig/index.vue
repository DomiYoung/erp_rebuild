<!--
 * @Descripttion: 视频授权申请
 * @Author: sr
 * @Date: 2023-06-12 15:38:25
 * @LastEditors: sr
 * @LastEditTime: 2023-06-12 15:38:25
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="SalesRulesConfig" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item :icon="iconCom(activeTableRow.deleted_value)" size="mini" @click.native="handleDelete(activeTableRow)">
          <span>{{ activeTableRow.deleted_value ? '启用' : ' 禁用' }}</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <PromptCom ref="PromptCom" :check-sale-rule-list="checkSaleRuleList" @submit="handleSubmit" @close="handleSubmit"/>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { StopSaleRuleByRuleNo, StartSaleRuleByRuleNo, CheckSaleRuleInfoByRulesNo } from '@/api/systemApi/SalesRulesConfig.js'
import PromptCom from './components/PromptCom.vue'
export default {
  name: 'SalesRulesConfig',
  components: {
    CommonList,
    PromptCom
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'erp',
      checkSaleRuleList: []
    }
  },
  computed: {
    iconCom() {
      return function(value) {
        return value ? 'el-icon-video-play' : 'el-icon-circle-close'
      }
    }
  },
  methods: {
    /**
    * @description: 右键
    * @param {type}
    * @return {type}
    */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 查看
     * @param {*} row
     * @return {*}
     */

    handleOpenDetail(row) {
      this.$router.push({
        name: 'salesRulesConfigDetail',
        query: {
          t: +new Date(),
          id: row.rules_no,
          type: 3,
          parent_t: this.$route.query.t,
          backUrl: 'salesRulesConfig'
        }
      })
    },

    /**
    * @description: 删除
    * @param {type}
    * @return {type}
    */
    handleDelete(row) {
      const status = row.deleted_value ? '启用' : '禁用'
      this.$confirm(`确认${status}该规则?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(async() => {
          const params = {
            rules_no: row.rules_no
          }
          if (row.deleted_value) {
            // 校验接口----判断新增数据是否与已开启的商品规则重复
            const res = await CheckSaleRuleInfoByRulesNo(params)
            if (res.data.res_content.length > 0) {
              // 存在---弹框提示用户进行选择
              this.checkSaleRuleList = res.data.res_content
              this.$nextTick(() => {
                this.$refs.PromptCom.openHandle()
              })
            } else {
              this.submit()
            }
          } else {
            StopSaleRuleByRuleNo(params).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message.success('操作成功！')
                this.$refs.commonList && this.$refs.commonList.getList()
              }
            })
          }
        })
    },
    /**
     * @description: 启用按钮
     * @param {type}
     * @return {type}
     */
    submit() {
      const params = {
        rules_no: this.activeTableRow.rules_no
      }
      StartSaleRuleByRuleNo(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message.success('操作成功！')
          this.$refs.commonList && this.$refs.commonList.getList()
        }
      })
    },

    /**
     * @description: 校验弹框的确认
     * @param {type}
     * @return {type}
     */
    handleSubmit() {
      this.submit()
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
