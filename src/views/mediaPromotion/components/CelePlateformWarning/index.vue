<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-09-28 10:29:39
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-28 16:42:07
-->
<template>
  <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" title="提示" width="500px">
    <div>
      <span>{{ celeInfo.prompt_msg }}</span>
      (红人:
      <a
        style="color:#02a7f0"
        class="pointer"
        @click="ToRedManDetail(celeInfo)"
      >
        {{ celeInfo && celeInfo.nick_name }}</a>
      ,推广平台: <span>{{ celeInfo.cele_plateform_name }}</span>)
    </div>
    <div slot="footer" class="dialog-footer flex_between_center">
      <span class="colord9 fz-s">点击红人昵称,跳转红人详情</span>
      <el-button @click="dialogFormVisible = false">好的,我知道了</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'CelePlateformWarning',
  props: {
    celeInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogFormVisible: false
    }
  },
  methods: {
    handleOpen() {
      this.dialogFormVisible = true
    },
    // 跳转到红人详情
    ToRedManDetail(row) {
      this.dialogFormVisible = false
      this.$emit('handleCloseCb')
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: row.celeb_id,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    }
  }
}
</script>
