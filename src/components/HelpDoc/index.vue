<template>
    <div class="help-icon">
        <el-tooltip class="item" effect="dark" content="说明文档" placement="top-start">
            <span class="cp">
                <a target="_blank" :href="href">
                    <i class="el-icon-question">
                    </i>
                </a>
            </span>
        </el-tooltip>

    </div>
</template>

<script>
export default {
  name: "HelpDoc",
  props: {
    href: {
      type: String
    }
  },
  data() {
    return {};
  },

  methods: {}
};
</script>

<style lang="scss" scoped>
.help-icon {
  position: absolute;
  width: 40px;
  height: 40px;
  right: 0;
  top: 0;
  background-color: #4d939f;
  border-radius: 0 0 0 100px;
  display: flex;
  align-items: flex-start;
}
.help-icon a {
  font-size: 25px;
  color: white;
  margin:0 0 0 10px;
}
</style>
