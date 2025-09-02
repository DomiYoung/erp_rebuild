<template>
  <!-- 选择查询 -->
  <div>
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogFormVisible"
      :append-to-body="true"
      :title="referenceType == 1 ? '选择查询' : referenceType == 2 ? '引用分组':''"
      width="60%"
      top="6vh"
    >
      <Subgroup
        v-bind="$attrs"
        :dialog-form-visible="dialogFormVisible"
        :reference-type="referenceType"
        @getMulData="getMulData"
      />
      <div slot="footer" :class="referenceType == 2 ? 'flex_between_center':''" class="dialog-footer">
        <el-checkbox v-trim v-if="referenceType == 2" v-model="isKeep" :true-label="1" :false-label="0">确定后继续</el-checkbox>
        <div>
          <el-button v-waves @click="dialogFormVisible = false">取消</el-button>
          <el-button
            v-waves
            type="primary"
            @click="submitApply()"
          >保存</el-button
          >
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone, parseTime } from '@/utils/index'
import Subgroup from './Subgroup'
export default {
  name: 'GroupList',
  components: {
    Subgroup
  },
  directives: {
    waves
  },
  props: {
    referenceType: {
      type: [String, Number],
      default: 0 // 0分组查询页面 1自定义配置选择查询 2引用分组
    }
  },
  data() {
    return {
      dialogFormVisible: false,
      selectionInfo: [],
      isKeep: false,
      ids: ''
    }
  },
  mounted() {},
  methods: {
    parseTime,
    deepClone,
    handleDiaShow() {
      this.dialogFormVisible = true
      this.$set(this, 'isKeep', false)
    },
    // 选择查询
    submitApply() {
      if (!this.isKeep) {
        this.dialogFormVisible = false
      }
      if (this.referenceType == 2) {
        this.$emit('handleSuccess', this.editAttrName())
      } else {
        this.$emit('handleSuccess', this.selectionInfo)
      }
    },
    getMulData(val) {
      this.selectionInfo = deepClone(val)
    },
    editAttrName() {
      this.selectionInfo.forEach((item, value) => {
        if (item.category_label) {
          item.function_name = item.category_label
          delete item.category_label
        }
        if (item.category_code) {
          item.function_code = item.category_code
          delete item.category_code
        }
        if (item.category_sort) {
          item.order_by = item.category_sort
          delete item.category_sort
        }
        if (item.id) {
          item.category_id = item.id
          delete item.id
        }
      })
      return this.selectionInfo
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/ .el-dialog__body {
  padding: 0px 0px;
}
</style>
