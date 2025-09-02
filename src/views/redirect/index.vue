<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2020-06-01 14:54:17
 * @LastEditors: your name
 * @LastEditTime: 2021-07-13 15:30:23
-->
<script>
export default {
  created() {
    const { params, query } = this.$route
    const { path } = params
    this.$router.replace({ path: '/' + path, query, params })
  },
  render: function(h) {
    return h() // avoid warning message
  }
}
</script>
