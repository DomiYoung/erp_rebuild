<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogColorRemarkVisible"
      :visible.sync="dialogColorRemarkVisible"
      :append-to-body="true"
      title="颜色备注"
      width="30%">
      <!-- 表格 -->
      <el-table :data="colorRemarkList" :class="{'table_bottom':!colorRemark}" border>
        <el-table-column label="颜色" prop="color" align="center" width="100">
          <template slot-scope="scope">
            <p :style="{ backgroundColor: scope.row['color'] }" class="color-selector"></p>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="name" align="center">
          <template slot-scope="scope">
            <el-input
              v-if="colorRemark"
              v-model="scope.row['name']"
              :disabled="scope.row['color'] === '#FFA53D'"
              :autosize="{ minRows: 1, maxRows: 2 }"
              type="textarea"
              placeholder="请输入改颜色备注" />
            <span v-else>{{ scope.row['name'] }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div v-if="colorRemark" slot="footer" class="dialog-footer">
        <el-button @click="dialogColorRemarkVisible = false">取 消</el-button>
        <el-button :loading="colorLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { UpdateDemandPlanColor } from '@/api/stockcontrol'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  props: {
    colorRemarkList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogColorRemarkVisible: false,
      colorRemark: checkPermissionByMeta('colorRemark', this.$route.meta.page_functions) === '9',
      colorLoading: false
    }
  },
  methods: {
    checkPermissionByMeta,
    // 备注弹框
    openHandle() {
      this.dialogColorRemarkVisible = true
    },
    // 保存处理
    handleSubmit() {
      this.colorLoading = true
      UpdateDemandPlanColor(this.colorRemarkList).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存数据成功'
          })
          this.dialogColorRemarkVisible = false
        }
      }).finally(() => {
        this.colorLoading = false
      })
    },
    closeHandle() {
      this.remark = ''
      this.dialogRemarkVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.table_bottom {
  margin-bottom: 25px;
}
.color-selector {
  width: 24px;
  height: 24px;
  display: inline-block;
  position: relative;
  margin-top: 0px;
  margin-bottom: -5px;
  color: var(--color);
}
</style>
