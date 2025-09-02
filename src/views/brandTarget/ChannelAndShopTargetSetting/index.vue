<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-16 15:09:39
-->
<template>
  <div>
    <SetGroupTargetDetail :flag="flag" />
  </div>
</template>
<script>
import SetGroupTargetDetail from "../components/SetGroupTargetDetail";
export default {
  name:"SetGroupTargetPage",
  components:{ SetGroupTargetDetail },
  data(){
    return{
      flag:"create"
    }
  },
}
</script>