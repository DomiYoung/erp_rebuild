<template>

    <div class="multiple">
        <slot name="select"></slot>
        <slot name="footer"></slot> 
    </div>

</template>

<script>
export default {
  name: "MultipleCheckBox",
  props: {},
  data() {
    return {};
  },
  mounted() {},

  methods: {}
};
</script>

<style scoped>
 .multiple{
     border: 1px solid #dcdfe6;
 }
</style>
