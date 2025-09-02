<template>
  <div class="cxd-FormulaEditor">
    <section class="cxd-FormulaEditor-content">
      <header class="cxd-FormulaEditor-header">{{ title }}</header>
      <slot></slot>
    </section>
  </div>
</template>

<script>
export default {
  props: {
    widths: {
      type: Number,
      default: null
    },
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
    }
  },
  mounted() {
  },
  methods: {

  }
}
</script>
<style lang="scss" scoped>
 .cxd-FormulaEditor-content {
     border-radius: 4px;
     border: 1px solid #e8e9eb;
 }
 .cxd-FormulaEditor-header {
     width: 100%;
     height:  30px;
     line-height:  30px;
     padding: 0 8px;
     box-sizing: border-box;
     background: #fafafa;
     border-radius: 4px 4px 0 0;
     border-bottom: 0;
     font-weight: 500;
 }
 .cxd-FormulaEditor {
   overflow: visible;
   max-width: 100%;
   box-sizing: content-box;
 }

 </style>
