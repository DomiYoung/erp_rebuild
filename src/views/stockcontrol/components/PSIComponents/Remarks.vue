<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogRemarkVisible"
      :title="remarkTitle"
      :visible.sync="dialogRemarkVisible"
      :append-to-body="true"
      width="40%">
      <el-table :loading="remarkLoading" :data="remarkList" :class="{'table_bottom':!authorityRemark}" border>
        <el-table-column label="时间" prop="remarkTime" align="left" />
        <el-table-column label="备注" prop="remark" align="left">
          <template slot-scope="scope">
            <el-input
              v-trim
              v-if="scope.$index === remarkList.length - 1 && authorityRemark"
              v-model="remark"
              :autosize="{ minRows: 2, maxRows: 4 }"
              type="textarea"
              placeholder="请输入备注内容" />
            <span v-else>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div v-if="authorityRemark" slot="footer" class="dialog-footer">
        <el-button @click="closeHandle">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetDemandRemarkList
} from '@/api/stockcontrol'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  props: {
    remarkTitle: {
      type: String,
      default: ''
    },
    keyNo: {
      type: String,
      default: ''
    },
    goodsNo: {
      type: String,
      default: ''
    },
    dateName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogRemarkVisible: false,
      remarkList: [],
      authorityRemark: checkPermissionByMeta('authorityRemark', this.$route.meta.page_functions) === '9',
      remark: '',
      remarkLoading: false,
      okLoading: false
    }
  },
  methods: {
    checkPermissionByMeta,
    // 备注弹框
    openHandle() {
      // 获取编辑详情
      const params = {
        goodsNo: this.goodsNo,
        columnKey: `${this.dateName}.${this.keyNo.replace('_', '.')}`
      }
      GetDemandRemarkList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.remarkList = res.data.res_content
          this.authorityRemark && this.remarkList.push({
            remark: '',
            remarkTime: ''
          })
          this.dialogRemarkVisible = true
        }
      })
    },
    // 保存处理
    handleSubmit() {
      this.$emit('submit', this.remark)
    },
    closeHandle() {
      this.remark = ''
      this.dialogRemarkVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
