<template>
  <el-link
    :href="renderLink(scope.row[item.field_code], item, scope.row)"
    :target="item.field_type === 'outerLink'?'_blank':''"
    type="primary"
    style="line-height:16px;vertical-align: baseline;">
    {{ convertStringToObj(item['memo'])['linkLabel'] || scope.row[item.field_code] }}
  </el-link>
</template>

<script>

export default {
  name: 'LinkComp',
  components: {
  },
  directives: {
  },
  props: {
  },
  data() {
    return {

    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {

    /**
     * @description: 渲染链接
     * @param {*}
     * @return {*}
     */
    renderLink(baseurl, item, scopeRow) {
      const memoObj = this.convertStringToObj(item['memo']) || {}
      // 如何判定memo拓展字段中都是url需要的字段 暂时无法确定
      // return baseurl ? `${baseurl}/?${this.parseMemoToJoinUrl(memoObj)}` : '###'
      return item.field_type === 'innerLink' ? this.parseMemoToJoinUrl(memoObj, scopeRow) : this.parseMemoToOuterLink(memoObj, baseurl)
    },
    /**
     * @description: 转化memo拼接到需要跳转的url
     * @param {*} item 配置memo项json转的对象
     * @param {*} scopeRow 当前行数据
     * @return {*}
     */
    parseMemoToJoinUrl(item, scopeRow) {
      if (Object.prototype.toString.call(item) !== '[object Object]') return ''
      const { path, ..._router } = item
      const queryParams = []
      // 容错在配置memo 跳转路由没有加斜杠问题
      path && queryParams.push(`#${path.slice(0, 1) === '/' ? '' : '/'}${path}?`)
      for (const key in _router) {
        if (_router.hasOwnProperty(key)) {
          // id 特殊处理 idcode就是Id 是选择使用行数据中哪个字段来给查询详情时id赋值
          /**
           *  注：如果传入的不是 idcode 而是其他变量id,需要用 ${} 包裹
           *  例如：{path: '/finance/financReportFormsDetail', report_id: '${report_id}', flag: '3', backPath: '/nc/commonList/finance/GenerateReportManager/generateReportManagerTableList'}
           */
          const reg = /^\$\{((?!\{).)*\}$/
          // 正则判断当前 memo 配置中是否有 ${} 自定义的变量，如果有 val 值就获取scopeRow变量的值，如果没有就直接取 key 值
          const val = reg.test(_router[key]) ? scopeRow[key] : _router[key]
          queryParams.push(`${key === 'idcode' ? 'id' : key}=${key === 'idcode' ? scopeRow[_router[key]] || scopeRow['id'] || '' : val || ''}`)
        }
      }
      queryParams.push(`t=${+new Date()}`)
      return queryParams.join('&')
    },
    /**
     * @description: 外部链接拼接
     * @param {*}
     * @return {*}
     */
    parseMemoToOuterLink(item, url) {
      if (Object.prototype.toString.call(item) !== '[object Object]') return ''
      const { iscdnTypeDownload } = item
      return iscdnTypeDownload ? this.BASE_CDN_API + url : url
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
