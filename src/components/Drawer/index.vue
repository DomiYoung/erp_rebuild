<template>
  <el-drawer :visible.sync="visible" :direction="direction" :before-close="close" :show-close="showClose" custom-class="drawer" :wrapperClosable="wrapperClosable" :withHeader="withHeader" :size="size"  :modal="modal" :close="close" :modal-append-to-body="modalAppendToBody" :append-to-body="appendToBody">
    <div class="flex_start_center">
      <span class="drawer-close flex_center_center cp" @click="close">
        <i class="el-icon-close"></i>
      </span>
      <div class="drawer-header flex_between_center w100">
        <!-- 标题 -->
        <div class="drawer-header-title fz-m">
          {{title}}
          <slot name="title"></slot>
        </div>
        <!-- 标题后部可以插入 -->
        <slot name="append"></slot>
      </div>
    </div>
    <div class="flex_start_start w100">
      <!-- tab -->
      <div v-if="isShowTab" class="drawer-tab">
        <div class="tabs">
          <div v-for="(item,index) in tabList" :key="index">
            <div :class="item.name==activeTabItem?'tabitem text-center active':'tabitem text-center'" @click="toggleActive(item.name)">
              <i :class="item.icon"></i>
              <p class="fz-s">{{item.title}}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="drawer-body w100">
        <!-- body -->
        <el-row>
          <el-col>
            <slot name="body"></slot>
          </el-col>
        </el-row>
      </div>
    </div>
  </el-drawer>
</template>

<script>
export default {
  name: "Drawer",
  props: {
    //  抽屉是否展示
    visible: {
      type: Boolean,
      default: false
    },
    // Drawer 打开的方向rtl / ltr / ttb / btt
    direction: {
      type: String,
      default: "rtl"
    },
    // 是否展示关闭按钮
    showClose: {
      type: Boolean,
      default: false
    },
    // 窗体大小
    size: {
      type: [Number, String],
      default: "50%"
    },
        modal: {
      type: Boolean,
      default: true
    },
    // 点击遮罩层是否可以关闭 Drawer
    wrapperClosable: {
      type: Boolean,
      default: false
    },
    // 不显示header栏
    withHeader: {
      type: Boolean,
      default: false
    },
    // 标题
    title: {
      type: String
    },
    //tabList
    // example:
    //  [
    //     { icon: "el-icon-date", title: "日程", name: "date1" },
    //     { icon: "el-icon-date", title: "日程", name: "date2" },
    //     { icon: "el-icon-date", title: "日程", name: "date3" }
    //   ]
    tabList: {
      type: Array,
      default: () => {
        return [];
      }
    },
    // 是否显示tabList
    isShowTab: {
      type: Boolean,
      default: true
    },
    // 激活状态的tab
    activeTabItem: {
      type: String
    },
    // 遮罩层是否插入到body
    modalAppendToBody: {
      type: Boolean,
      default: false
    },
     // 是否插入到body
    appendToBody: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {};
  },
  mounted() {},
  methods: {
    /**
     *  关闭抽屉 双向绑定visible
     *  @returns {Boolean}
     *  @example
     * close()
     */
    close() {
      this.$emit("update:visible", false);
    },
    /**
     *  切换tab 双向绑定activeTabItem
     *  @returns {String}
     *  @example
     * toggleActive()
     */
    toggleActive(val) {
      this.$emit("update:activeTabItem", val);
    }
  }
};
</script>

<style>
.drawer {
  background: #f2f2f2;
}
.drawer .el-drawer__header {
  display: none;
}
.drawer .drawer-header {
  height: 44px;
  padding: 0 10px;
  background: white;
}
.drawer .drawer-close {
  background: #f2f2f2;
  width: 44px;
  height: 44px;
}
.drawer .drawer-close i {
  font-size: 25px;
  transition: all 0.1s ease-out;
}
.drawer .drawer-close i:hover {
  transform: scale(1.2);
}
.drawer .drawer-tab {
  background: white;
  width: 42px;
  height: 97vh;
  display: table;
}
.drawer .drawer-tab .el-tabs__item {
  padding: 0;
  text-align: center;
}
.drawer .tabs {
  /* padding: 10px 0 0 0; */
}
.drawer .tabs .tabitem icon {
  width: 16px;
  height: 16px;
}
.drawer .tabs .tabitem p {
  margin: 5px 0 0 0;
}
.drawer .tabs .tabitem {
  padding: 8px 0;
  cursor: pointer;
  color: #4d939f;
}
.drawer .tabs .tabitem:hover {
  opacity: 0.8;
}
.drawer .tabs .active:hover {
  opacity: 1;
}
.drawer .tabs .active {
  background: #4d939f;
  color: white;
}
.drawer .drawer-body {
  padding: 10px;
}
</style>
