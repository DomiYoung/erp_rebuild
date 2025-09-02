<!--
 * @Descripttion:暂估消耗单
 * @Author: etong
 * @Date: 2022-04-27 15:37:59
 * @LastEditors: sr
 * @LastEditTime: 2024-03-20 10:05:42
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <!-- 审批状态：通过    推送状态:推送失败 -->
        <el-dropdown-item :disabled="activeTableRow.status !== 20 || activeTableRow.push_status !== 9" size="mini" icon="el-icon-s-promotion" @click.native="pushHandle(activeTableRow)">
          <span>重新推送</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Api from '@/api/platformRecharge/index'
export default {
  name: 'AdPublishList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'celeb',
      docModel: 'TempConsumeModule'
    }
  },
  methods: {
     /**
     * @description:点击右键回调方法
     * @param {type}
     * @return {type}
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    
    /**
     * @description:重新推送方法
     * @param {type}row：当前行数据
     * @return {type}
     */
    pushHandle(row) {
      const params = {
        tempId:row.id
      }
      Api.PushTempConsumToSrm(params).then((response) => {
        if (response.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: '推送成功！',
          });
          // 刷新当前列表
          this.$refs.commonList && this.$refs.commonList.getList(row)
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    }

  }
}
</script>
