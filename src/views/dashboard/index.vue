<template>
  <!-- <div :class="'dashboardbg_'+index" class="dashboard-editor-container "> -->
  <div class="dashboard-editor-container dashboardbg_2">
    <div class=" clearfix">
      <!-- <pan-thumb :image="avatar" style="float: left;">
        <p style=" color:#333;">
          Thank you for playing my project.
          <span>*^_^*</span>
        </p>
      </pan-thumb> -->
      <!-- <div class="info-container">
        <span class="display_name">{{ name }}</span>
        <span style="font-size:20px;padding-top:20px;display:inline-block;">欢迎使用</span>
      </div> -->
    </div>
    <!-- <panel-group v-permission="['supplier']" :num='datanum' /> -->
    <notice-info></notice-info>
    <router-view></router-view>
    <!-- <div>
      <img :src="Gifs[index]" class="emptyGif">
    </div> -->
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import PanThumb from "@/components/PanThumb";
import NoticeInfo from "./components/NoticeInfo";
import PanelGroup from "./components/PanelGroup";
import permission from "@/directive/permission/index.js"; // 权限判断指令
import checkPermission from "@/utils/permission"; // 权限判断函数

export default {
  name: "DashboardEditor",

  components: { PanThumb, PanelGroup, NoticeInfo },
  directives: { permission },
  data() {
    return {
      emptyGif:
        "https://wpimg.wallstcn.com/0e03b7da-db9e-4819-ba10-9016ddfdaed3",
      datanum: {},
      Gifs: [
        "http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/1.gif",
        "http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/2.gif",
        "http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/3.gif",
        "http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/4.gif",
        "http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/5.gif",
        "http://cdn.mallimg.shjinjia.com.cn/Uploads/Gifs/6.gif"
      ],
      index: Math.round(Math.random() * 5)
    };
  },
  computed: {
    ...mapGetters(["name", "avatar", "roles"])
  },
  created() {
    // const n = this.roles.some(f => f == "supplier");
    // if (n) {
    //   this.GetHomepage();
    // }
  },
  methods: {
    // GetHomepage() {}
  },
  destroyed() {
    
  },
};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.emptyGif {
  display: block;
  width: 45%;
  margin: 0 auto;
}
.dashboardbg_0 {
  background-color: #e3e3e3;
}
.dashboardbg_1 {
  background-color: #f7f8f8;
}
.dashboardbg_2 {
  background-color: #ffffff;
}
.dashboardbg_3 {
  background-color: #ffffff;
}
.dashboardbg_4 {
  background-color: #ffffff;
}
.dashboardbg_5 {
  background-color: #eeeeee;
}
.dashboard-editor-container {
  // min-height: 100vh;
  padding: 10px 10px 0px;
  .pan-info-roles {
    font-size: 12px;
    font-weight: 700;
    color: #333;
    display: block;
  }
  .info-container {
    position: relative;
    margin-left: 190px;
    height: 150px;
    line-height: 200px;
    .display_name {
      font-size: 48px;
      line-height: 48px;
      color: #212121;
      position: absolute;
      top: 25px;
    }
  }
}
</style>
