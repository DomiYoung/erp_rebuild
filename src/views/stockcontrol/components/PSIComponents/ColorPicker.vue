<template>
  <div class="color_home">
    <el-tooltip v-for="(item, index) in colorRemarkList" :key="index" :disabled="!item.name" :content="item.name" class="item" effect="dark" placement="top-start" >
      <div :style="{ backgroundColor: item.color }" :class="{ selected: selectedColor === item.color && selectedCm(item.color) }" class="color-selector" @click="selectColor(item.color)">
        <input :name="`color_${index}`" :value="item.color" type="hidden"/>
      </div>
    </el-tooltip>

  </div>
</template>

<script>
export default {
  props: {
    color: {
      type: String,
      default: ''
    },
    colorRemarkList: {
      type: Array,
      default: () => []
    },
    type: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      selectedColor: null
    }
  },
  computed: {
    selectedCm() {
      return function(value) {
        const status = value === '#FFA53D' && this.type === 'PSI'
        return !status
      }
    }
  },
  mounted() {
    this.selectedColor = this.color
  },
  methods: {
    selectColor(color) {
      this.selectedColor = color
    }
  }
}
</script>

<style lang="scss" scoped>
.color_home {
 width: 210px;
}
.color-selector {
 width: 24px;
 height: 24px;
 display: inline-block;
 position: relative;
 margin-right: 10px;
 margin-bottom: 10px;
 cursor:pointer
}

/deep/.color-selector.selected:after {
    box-sizing: content-box;
    content: "";
    border: 2px solid #fff;
    border-left: 0;
    border-top: 0;
    height: 12px;
    left: 7px;
    position: absolute;
    top: 2px;
    transform: rotate(45deg) scaleY(0);
    width: 8px;
    transition: transform .15s ease-in .05s;
    transform-origin: center;
    transform: rotate(45deg) scaleY(1);
}

/deep/.color-selector input[type="hidden"] {
 display: none;
}
</style>
