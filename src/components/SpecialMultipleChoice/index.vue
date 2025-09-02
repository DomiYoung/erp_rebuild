<template>
  <div>
    <div class="flex_between_center">
      <!-- 多选下拉框 -->
      <el-select
        v-model="selectedIds"
        :remote-method="remoteMethod"
        :loading="listLoading"
        class="w100"
        multiple
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择"
        @change="handleChange"
        @remove-tag="handleRemoveTag"
      >
        <el-option v-for="item in optionList" :key="item[idField]" :label="item[nameField]" :value="item[idField]" />
      </el-select>
      <!-- 更多按钮 -->
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen" />
    </div>

    <!-- 多选弹框 -->
    <MultipleSelectPop
      ref="multipleSelectPop"
      :dialog-title="dialogTitle"
      :search-fields="searchFields"
      :api-config="apiConfig"
      :base-data-types="baseDataTypes"
      :initial-query="filterQuery"
      @select="handlePopupSelect"
    />
  </div>
</template>

<script>
import { getPageList } from '@/api/system'
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'

export default {
  name: 'SpecialMultipleChoice',
  components: {
    MultipleSelectPop
  },
  props: {
    // 选中的ID数组
    value: {
      type: Array,
      default: () => []
    },
    // ID字段名
    idField: {
      type: String,
      default: 'id'
    },
    // 名称字段名
    nameField: {
      type: String,
      default: 'name'
    },
    // 弹窗标题
    dialogTitle: {
      type: String,
      default: '选择数据'
    },
    // 搜索字段配置
    searchFields: {
      type: Array,
      default: () => []
    },
    // 接口配置
    apiConfig: {
      type: Object,
      default: () => ({
        docModel: '',
        queryName: '',
        fieldConfMethod: ''
      })
    },
    // 基础数据源类型
    baseDataTypes: {
      type: String,
      default: ''
    },
    // 固定查询条件
    initialQuery: {
      type: Object,
      default: () => ({})
    },
    // 过滤ID字段
    filterId: {
      type: String,
      default: ''
    },
    // 过滤字段
    filterField: {
      type: String,
      default: ''
    },
    // 父组件传递的ID数组
    idList: {
      type: Array,
      default: () => []
    },
    // 父组件传递的名称数组
    nameList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      listLoading: false,
      selectedIds: this.value, // 选中的ID数组
      optionList: [], // 下拉选项列表
      selectedItems: [], // 选中的完整数据
      filterQuery: {} // 用于存储过滤的ID
    }
  },
  watch: {
    // 监听外部传入的value变化
    value: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.selectedIds = [...newVal]
          this.updateSelectedItems()
        } else {
          this.selectedIds = []
          this.selectedItems = []
          this.updateSelectedItems()
        }
      },
      immediate: true,
      deep: true
    },
    // 监听父组件传递的ID列表变化
    idList: {
      handler(newVal) {
        this.processDataList()
      },
      immediate: true,
      deep: true
    },
    // 监听父组件传递的名称列表变化
    nameList: {
      handler(newVal) {
        this.processDataList()
      },
      immediate: true,
      deep: true
    },
    // 监听initialQuery变化
    initialQuery: {
      handler(newVal) {
        // 合并initialQuery到filterQuery
        this.filterQuery = { ...this.filterQuery, ...newVal }
      },
      immediate: true,
      deep: true
    }
  },
  created() {
    // 将initialQuery合并到filterQuery中
    this.filterQuery = { ...this.initialQuery }
    // 初始化数据列表
    this.processDataList()
  },
  methods: {
    /**
     * @description: 处理父组件传递的数据，构建optionList
     */
    processDataList() {
      const { idList, nameList, idField, nameField } = this
      if (idList && nameList && idList.length > 0 && nameList.length > 0) {
        // 确保两个数组长度一致
        const maxLength = Math.min(idList.length, nameList.length)
        const processedList = []

        for (let i = 0; i < maxLength; i++) {
          if (idList[i] && nameList[i]) {
            processedList.push({
              [idField]: idList[i],
              [nameField]: nameList[i]
            })
          }
        }

        this.optionList = processedList
        this.updateSelectedItems()
      } else {
        this.optionList = []
      }
    },

    /**
     * @description: 远程搜索方法
     */
    remoteMethod(query) {
      if (query !== '') {
        this.listLoading = true
        // 构建查询参数
        const params = {
          docModel: this.apiConfig.docModel,
          queryName: this.apiConfig.queryName,
          page_size: 50,
          page_no: 1,
          query: {
            [this.nameField]: query,
            ...this.initialQuery
          }
        }

        getPageList(params)
          .then(res => {
            if (res.data.res_status_code === '0') {
              const { data_list } = res.data.res_content
              // 合并新数据到现有optionList，避免重复
              const newOptions = data_list.filter(item =>
                !this.optionList.some(option => option[this.idField] === item[this.idField])
              )
              this.optionList = [...this.optionList, ...newOptions]
            } else {
              this.$message.error(res.data.res_message)
            }
          })
          .finally(() => {
            this.listLoading = false
          })
      }
    },

    /**
     * @description: 更新选中项的完整数据
     */
    updateSelectedItems() {
      this.selectedItems = this.optionList.filter(item =>
        this.selectedIds.includes(item[this.idField])
      )
      // 触发选中数据变更事件
      this.$emit('input', this.selectedIds)
      this.$emit('update:selectedIds', this.selectedIds)
      this.$emit('update:selectedNames', this.selectedItems.map(item => item[this.nameField]))
      this.$emit('update:selectedItems', this.selectedItems)
    },

    /**
     * @description: 下拉选择变更处理
     */
    handleChange(values) {
      this.selectedIds = values
      this.updateSelectedItems()
    },

    /**
     * @description: 移除标签处理
     */
    handleRemoveTag(removedValue) {
      this.selectedIds = this.selectedIds.filter(id => id !== removedValue)
      // 处理下拉数据源
      this.optionList = this.optionList.filter(item => item[this.idField] !== removedValue)
      this.updateSelectedItems()
    },

    /**
     * @description: 打开弹框
     */
    handleOpen() {
      // 构建弹框查询条件，包含已选ID用于过滤
      this.initialClearSelectPop()
      // 需要根据当前selectedIds更新处理下拉数据源,有多少个选中项就有多少个下拉选项
      this.optionList = this.optionList.filter(item => this.selectedIds.includes(item[this.idField]))
      // 打开弹框
      this.$refs.multipleSelectPop.handleOpen()
    },

    initialClearSelectPop() {
      const list = []
      // 过滤已经选择的数据
      this.filterQuery[this.filterField] = ''
      if (this.selectedItems && this.selectedItems.length > 0) {
        this.selectedItems.forEach((item) => {
          list.push(item[this.idField])
        })
        // 去重
        const uniqueList = [...new Set(list)]
        const ids = uniqueList.join(',')
        this.filterQuery[this.filterField] = ids
      }
    },

    /**
     * @description: 处理弹框选择
     */
    handlePopupSelect(selectedData) {
      // 合并新选中的数据到optionList
      const newOptions = selectedData.filter(item =>
        !this.optionList.some(option => option[this.idField] === item[this.idField])
      )

      this.optionList = [...this.optionList, ...newOptions]

      // 更新选中ID
      this.selectedIds = this.optionList.map(item => item[this.idField])
      this.updateSelectedItems()
    }

    // 清空下拉选择

  }
}
</script>

<style lang="scss" scoped>
.flex_between_center {
  display: flex;
  align-items: center;
  gap: 8px;
}

.w100 {
  width: 100%;
}

.flex_grow {
  flex-grow: 0;
  flex-shrink: 0;
}
</style>
