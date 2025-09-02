<!--
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-26 12:08
 * @LastEditors: your name
 * @LastEditTime: 2021-02-24 17:56:40
-->
<template>
    <ActivityDetail :flag="$route.query.flag"/>
</template>
<script>
import ActivityDetail from "../components/activityDetail"; // 明细
export default {
    name:'viewActivity',
    components: {
        ActivityDetail,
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