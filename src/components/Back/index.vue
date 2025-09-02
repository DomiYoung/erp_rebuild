<template>

  <i class="el-icon-arrow-left back" @click="back">返回</i>

</template>

<script>
export default {
  name: "Back",
  props: {
    t: {
      type: [String, Number], // 时间戳
      required: true
    },
    link: {
      type: String, // 时间戳
      required: true
    },
    pn: {
      type: String
    }
  },
  data() {
    return {
      visible: false,
      interval: null,
      isMoving: false
    };
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.handleScroll);
    if (this.interval) {
      clearInterval(this.interval);
    }
  },
  methods: {
    back() {
      if (window.history.length <= 1) {
        this.$router.push({ path: "/" });
        return false;
      } else {
        this.$store.dispatch("delView", this.$route);
        if (this.pn) {
          this.$router.push({
            name: this.pn,
            query: {
              t: +this.t // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
          });
        } else {
          this.$router.push({
            name: this.link,
            query: {
              t: +this.t // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
          });
        }

        // this.$router.go(-1);
      }
    }
  }
};
</script>

<style scoped>
.back {
  cursor: pointer;
}
.back-to-ceiling {
  position: fixed;
  display: inline-block;
  text-align: center;
  cursor: pointer;
}

.back-to-ceiling:hover {
  background: #d5dbe7;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.back-to-ceiling .Icon {
  fill: #9aaabf;
  background: none;
}
</style>
