import {GetPurchaseSecond} from '@/api/product'
export default {
  data() {
    const self = this
    return {
      purchaseKey:0,
      purchaseLazyProps: {
        lazy: true,
        lazyLoad(node, resolve) {
          if (!self.firstNode || !self.firstResolve) {
            if (node.level === 0) {
              self.firstNode = node
              self.firstResolve = resolve
              self.generatePurchaseData(node, resolve)
            }
            return
          }
          self.generatePurchaseData(node, resolve)
        }
      },
    }
  },
  methods: {
    // 采购分类
    purchaseChangeNode(node) {
      if (node) {
        this.formData.purchase_property_id = node.slice(-1)[0]
      }
    },

    // 刷新Key
    refreshPurchaseKey() {
      this.purchaseKey++
    },

     /**
     * @description: 财务分类：级联子节点生成
     * @param {*} node 子节点
     * @param {*} resolve
     * @return {*}
     */
     async generatePurchaseData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      const params = level >= 1 ? { parent_id: value, level: level } : { parent_id: 0, level: 0 }
      try {
        const response = await GetPurchaseSecond(params)
        const res_content = response.data.res_content || []
        // 使用 this.$nextTick 来确保数据已经准备好
        this.$nextTick(() => {
          const nodes = res_content.map((item) => {
            const isLeaf = item.is_need_child
            const parentDisabled = node.level > 0 ? node.disabled : false
            return {
              label: item.property_value,
              value: item.id,
              leaf: !isLeaf,
              disabled: this.isLeafDisabled(this.formData, item, parentDisabled)
            }
          })
          resolve(nodes)
        })
      } catch (error) {
        this.$message.error('获取数据失败',error)
      }
    },

    /**
     * @description: 业务分类子节点是否禁用
     * @param {*} item 当前树节点
     * @param {*} formData 表单数据
     * @return {*}
     */
    isLeafDisabled(formData, item, parentDisabled = false) {
      const { property_value, status, property_level } = item

      // 如果父节点被禁用，则子节点也被禁用
      if (parentDisabled) {
        return true
      }

      // 如果节点状态为 10，则无论其他条件如何，该节点都应该被禁用
      if (status === 10) {
        return true
      }

      // 当 formData.sku_goods_type > 4 时，只有第一层且符合条件的节点不被禁用
      if (formData.sku_goods_type > 4) {
        if (property_level === 0) {
          // 如果是第一层节点，检查 property_value 是否在指定列表中
          return !this.indirectProcurementBusinessCategoryList.includes(property_value)
        } else {
          // 对于非第一层节点，继承其父节点的禁用状态
          return parentDisabled
        }
      }

      // 如果以上条件都不满足，则默认不禁用节点
      return false
    },
  }
}
