export default {
  data(){
    return {
      fieldPermissionsData: {},
      fieldPermissionList: [],
      fieldEditPermissionData: []
    }
  },
  methods: {
    /**
     * @description: 获取用户字段权限
     * @param {Array} fieldPermissionLis 字段权限列表
     * @return {*}
     */
    getFeldPermission(fieldPermissionList = []) {
      const fieldPermissionsData = {}
      /* 将每个字段的权限值转换为对应的禁用或隐藏属性存储在 fieldPermissionsData 对象中
        * 1. 如果权限值为 1，设置该属性为 true，表示禁用该字段
        * 2. 如果权限值为 0，设置该属性为 true，表示隐藏该字段
      */
      fieldPermissionList.forEach(el => {
        fieldPermissionsData[`${el.field_code}_disabled`] = el.permission === 1
        fieldPermissionsData[`${el.field_code}_hide`] = el.permission === 0
      })
      this.$set(this, 'fieldPermissionsData', fieldPermissionsData || {})
      this.$set(this, 'fieldPermissionList', fieldPermissionList)
    },

    /**
      * @description: 根据权限判断是否展示当前字段
      * @param {String} field_code 字段值
      * @return {Boolean} 返回字段的相反值来决定是否显示
      */
    hasPermission(field_code) {
      return !this.fieldPermissionsData[`${field_code}_hide`]
    },

    /**
     * @description: 根据权限判断是否禁用当前字段
     * @param {String} field_code 字段值
     * @param {Boolean} isHavechangeObj 判断变更对象是否包含当前字段,默认true
     * @return {Boolean} 返回字段的相反值来决定是否显示
     */
    isFieldDisabled(field_code, isHavechangeObj = true) {
      const changesIncludeField = isHavechangeObj && Object.keys(this.changeObj).includes(field_code)
      const fieldIsDisabled = this.fieldPermissionsData[`${field_code}_disabled`]
      return changesIncludeField || fieldIsDisabled
    },

    /**
     * @description: 格式化保存的sku数据
     * @param {Object} formData 保存的sku数据
     * @return {Object} 过滤已隐藏字段的保存数据
     */
    filterHideFormdata(formData) {
      // 将保存的数据对象转为数组
      const saveFormdataList = Object.entries(formData).map(([key, value]) => {
        return { key, value }
      })

      // 获取权限数组内隐藏字段list
      const hideFieldList = this.fieldPermissionList.filter(el => el.permission === 0).map(j => j.field_code)

      // 将保存字段过滤掉已隐藏字段，隐藏字段不需要保存
      const filterHideFieldList = saveFormdataList.filter(item => !hideFieldList.includes(item.key))

      // 将保存的数据数组转回对象
      const filterHideFormData = Object.fromEntries(filterHideFieldList.map(item => [item.key, item.value]))

      return filterHideFormData
    },


     /**
     * @description: 获取用户字段权限
     * @param {Array} fieldEditPermissionLis 字段权限列表
     * @return {*}
     */
     getFeldEditPermission(fieldPermissionList = []) {
      // 过滤出fieldPermissionList中permission为2的字段
      this.fieldEditPermissionData = []
      fieldPermissionList.forEach(el => {
        if (el.permission !== 2) {
          this.fieldEditPermissionData.push(el.field_code)
        }
      })
      return this.fieldEditPermissionData
     },

    //  根据编辑权限，过滤出符合必填的校验字段
    getMandatoryFieldProcessing(rules = {}) {
      // 过滤出符合权限的校验规则
      if (!this.fieldEditPermissionData) {
        return rules
      }
      const filteredRules = Object.keys(rules).reduce((acc, key) => {
        if (!this.fieldEditPermissionData.includes(key)) {
            acc[key] = rules[key];
        }
        return acc;
      }, {});
      return filteredRules
    }

  }
}

