<template>
  <div style="display:inline-block">
    <el-button v-if="showType=='button'||showType=='text'" size="mini" type="primary" @click="open()">
      T^T {{title}}
      <el-dialog :title="title" :visible.sync="dialogTableVisible" width="30%" :append-to-body="true">
        <el-image src="http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/ing.gif" fit="cover"></el-image>
      </el-dialog>
    </el-button>
    <el-image v-if="showType=='img'" style="width:250px" src="http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/ing.gif" fit="cover"></el-image>
  </div>
</template>

<script>
export default {
  name: "Developing",
  props: {
    title: {
      type: String, //文件列表
      default: "tips"
    },
    showType: {
      //已什么形式展现，button?text?img
      type: String,
      default: "button"
    }
  },
  data() {
    return {
      dialogTableVisible: false
    };
  },
  created() {},
  methods: {
    open() {
      this.dialogTableVisible = true;
    }
  }
};
</script>

<style scoped>
</style>
