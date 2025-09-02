<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: etong
 * @LastEditTime: 2020-10-31 15:15:02
-->
<template>
    <AsnDetail :flag="$route.query.flag"/>
</template>
<script>
import AsnDetail from "../components/AsnDetail"; // 明细
export default {
    name:'editASN',
    components: {
        AsnDetail,
    },
    props: {
    },
    data() {
        return {
         
        };
    },
    computed: {},
    watch: {},

    created() {
    },
    mounted() {

    },
    methods: {
       
    },
  
}
</script>
<style lang='scss' scoped>

</style>