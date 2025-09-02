<!--
 * @Descripttion:  
 * @Author: etong
 * @Date: 2021-06-07 19:23:50
 * @LastEditors: WangQi
 * @LastEditTime: 2021-06-25 10:25:29
-->
<template>
  <div v-if="visible" :class="'bottom-popover'">
    <div ref="bottomPopoverMain" class="bottom-popover-main" :style="{height:height+'px'}">
      <div class="bottom-popover-line" id="bottom-popover-line"></div>
      <div class="bottom-popover-header">
        <slot name="header"></slot>
        <i class="el-icon-close cp close-btn" @click="handleClose"></i>
      </div>
      <div class="bottom-popover-body">
        <slot name="body"></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "BottomPopover",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    clientHeight: {
      type: Number
    }
  },
  mounted() {
    this.drag();
  },
  data() {
    return {
      offsetHeight: 0
    };
  },
  created() {},
  methods: {
    handleClose() {
      this.$emit("update:visible", false);
    },
    drag() {
      let resize = document.getElementById("bottom-popover-line");
      if(resize){
        resize.onmousedown = (a)=> {
          document.onmousemove = (e)=> {
            let endY = e.clientY;
            this.$emit("update:clientHeight", endY);
            this.$emit("update:height", document.body.clientHeight-endY); // 底部height = 可视区域高度 - 当前移动线的垂直坐标
          };
          document.onmouseup = ()=> {
            document.onmousemove = null;
            document.onmouseup = null;
            resize.releaseCapture && resize.releaseCapture();
          };
          resize.setCapture && resize.setCapture();
          return false;
        };
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.bottom-popover {
  width: 100%;
  position: relative;
  background: #f3f1f1;
  z-index: 1000;
  .bottom-popover-line {
    height: 1px;
    width: 100%;
    cursor: row-resize;
    background: #d7d7d7;
  }
  .bottom-popover-main {
    bottom: 0;
    position: absolute;
    width: 100%;
    .bottom-popover-header {
      background: white;
      display: flex;
      justify-content: space-between;
      align-items: center;
      overflow: hidden;
      // border-bottom: 1px solid #d7d7d7;
      box-shadow: 0px 5px 5px #aaaaaa59;
      padding: 5px 10px;
      position: relative;
      z-index: 1001;
      height: 30px;
    }
    .bottom-popover-body {
      background-color: #f4f4f4;
    }
  }
}
</style>
