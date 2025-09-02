<template>
  <!-- 红人头像组件 todo 克帅 -->
  <div class="avatar">
    <!-- 头像 -->
    <div class="realAll">
      <div v-if="showAvatar" class="realava ">
        <el-avatar style="display:inline-block" size="large">
          <img v-if="avatarUrl" :src="avatarUrl"/>
          <span v-else>{{ avatarText }}</span>
        </el-avatar>
      </div>
      <!-- 字体 -->
      <div class="reaText">
        <div>
          <div :class="{titleava:true,titleActive:isUnderLine}" @click="handleClickTo">{{ name }}</div>
          <div>
            <el-tag v-if="type == 1" type="danger">{{ typeName }}</el-tag>
            <el-tag v-if="type == 2" type="success">{{ typeName }}</el-tag>
            <el-tag v-if="type == 3" type="warning">{{ typeName }}</el-tag>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'RedHead',
  props: {
    celebrity_id: {
      type: [String, Number]
    },
    avatarUrl: {
      type: String
      // require: true
    },
    name: {
      type: String,
      default: ''
    }, // 传入nick_name
    type: {
      type: [Number, String],
      default: 1
    }, // 传入类型
    typeName: {
      type: String
    },
    isUnderLine: {
      type: Boolean,
      default: false
    }, // 是否下划线
    showAvatar: {
      type: Boolean,
      default: true
    } // 是否显示头像
  },
  data() {
    return {
      circleUrl: ''
    }
  },
  computed: {
    avatarText() {
      if (this.name && this.name.length >= 2) {
        return this.name.slice(0, 2)
      } else {
        return this.name
      }
    }
  },
  methods: {
    // 点击跳转
    handleClickTo() {
      this.$emit('handleClickTo', { celebrity_id: this.celebrity_id, nick_name: this.name })
    }
  }
}
</script>

<style scoped>
    .avatar{
        /* width:180px; */
        box-sizing: border-box;
        display: flex;
        justify-content: flex-start;
        align-items: center;
    }
    .avatar >>> .el-avatar{
        background: #688cf5;
    }
    .avatar >>> .el-avatar--large{
        width: 48px;
        height: 48px;
        line-height: 48px;
    }
    .realAll{
        overflow: hidden;
        line-height: normal;
        display: flex;
        align-items: center;
    }

    /* 头像 */
    .realava{
        display: flex;
        align-items: center;
        padding:5px 0;
        float: left;
        box-sizing: border-box;
        margin: 0  5px 0 0;
    }
    /* 字体 */
    .reaText{
        width:80px;
        /* height:48px; */
        padding:5px 0;
        float: left;
        /* margin-left:8px; */
        margin-top:8px;
        box-sizing: border-box;
    }
    .babel{
        margin-top:3px;
    }
    .titleava{
        font-size:12px;
        cursor: pointer;
    }
    .titleActive{
        text-decoration:underline;
    }
</style>

