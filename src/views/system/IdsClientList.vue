<template>
  <div>
    <CommonList ref="commonList" module-prop="sso" doc-model-prop="IdsClient"/>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'IdsClientList',
  components: {
    CommonList
  },
  data() {
    return {
      logData: {},
      isCustom: true,
      exportDisable: false
    }
  },
  created() {

  }

}
</script>
   <style lang='scss' scoped>

   </style>

