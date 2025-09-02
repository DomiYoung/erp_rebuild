<!--
 * @Descripttion: 红人广告发布
 * @Author: etong
 * @Date: 2022-04-27 15:37:59
 * @LastEditors: WangQi
 * @LastEditTime: 2022-06-01 10:05:42
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item :disabled="activeTableRow.is_becanceled==0" size="mini" icon="el-icon-s-promotion" @click.native="cancelPublish(activeTableRow)">
          <span>取消发布</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import lowCodeApis from '@/api/commonPage/common.js'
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
      module: 'hr',
      docModel: 'AdPublishModule'
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 取消发布
    cancelPublish(row) {
      const params = {
        module: this.module,
        params: {
          id: row.id,
          docModel: this.docModel
        }
      }
      lowCodeApis.DeleteDocumentById({
        ...params
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$refs.commonList && this.$refs.commonList.getList(row)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }

  }
}
</script>
