<template>
  <!-- 选择查询 -->
  <div>
    <Subgroup :reference-type="0" />
  </div>
</template>

<script>
import Subgroup from './components/Subgroup'

export default {
  name: 'CustomQuery',
  components: {
    Subgroup
  },
  data() {
    return {}
  }
}
</script>

<style lang="scss" scoped></style>
